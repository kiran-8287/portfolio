import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLenis } from 'lenis/react';
import {
  FiX,
  FiSend,
  FiMic,
  FiVolume2,
  FiVolumeX,
  FiTrash2,
  FiDownload,
  FiCopy,
  FiCheck,
} from 'react-icons/fi';
import { portfolioData } from '../data/portfolio';
import robotImg from '../assets/robot.png';
import './AIChatAssistant.css';

type Message = {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
};

interface Dictation {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onstart: (() => void) | null;
  onresult: ((event: { resultIndex: number; results: SpeechRecognitionResultList }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

type VoiceWindow = Window & {
  SpeechRecognition?: new () => Dictation;
  webkitSpeechRecognition?: new () => Dictation;
  webkitAudioContext?: typeof AudioContext;
};

function loadMessages(): Message[] {
  try {
    const saved: Message[] = JSON.parse(localStorage.getItem('ai_kiran_chat_history') ?? '[]');
    return saved.map((m) => ({ ...m, timestamp: new Date(m.timestamp) }));
  } catch {
    return [];
  }
}

function messageId() {
  return Math.random().toString(36).substring(7);
}

interface AIChatAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

function KiranAvatar({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const dims = size === 'md' ? 'w-8 h-8' : 'w-7 h-7';
  return (
    <div className={`${dims} rounded-[4px] border border-hairline bg-surface shrink-0 overflow-hidden`}>
      <img src={robotImg} alt="Kiran AI" className="w-full h-full object-cover" />
    </div>
  );
}

function CodeBlock({ code, language }: { code: string; language: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-3 rounded-[4px] overflow-hidden font-mono text-xs border border-hairline bg-surface-muted">
      <div className="flex justify-between items-center px-3 py-1.5 border-b border-hairline text-ink-muted">
        <span className="uppercase text-[10px] tracking-wider font-semibold text-accent">
          {language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 hover:text-ink transition-colors cursor-pointer"
        >
          {copied ? <FiCheck className="w-3 h-3 text-signal" /> : <FiCopy className="w-3 h-3" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="p-3 overflow-x-auto text-ink">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function renderFormattedText(text: string) {
  const tokens = text.split(/(\*\*.*?\*\*|`.*?`)/g);
  return tokens.map((token, index) => {
    if (token.startsWith('**') && token.endsWith('**')) {
      return (
        <strong key={index} className="font-semibold text-ink">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('`') && token.endsWith('`')) {
      return (
        <code
          key={index}
          className="px-1 py-0.5 rounded-[3px] bg-surface-muted font-mono text-xs text-accent border border-hairline"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return token;
  });
}

function MarkdownMessage({ text }: { text: string }) {
  const cleanText = text.replace(/\[NAVIGATE:\w+\]/g, '').trim();
  const parts = cleanText.split(/(```[\s\S]*?```)/g);

  return (
    <div className="space-y-2 text-sm leading-relaxed break-words text-ink">
      {parts.map((part, index) => {
        if (part.startsWith('```')) {
          const lines = part.split('\n');
          const firstLine = lines[0].replace('```', '').trim();
          const language = firstLine || 'code';
          const code = lines.slice(1, -1).join('\n');
          return <CodeBlock key={index} code={code} language={language} />;
        }
        const paragraphs = part.split('\n');
        return paragraphs.map((para, pIndex) => {
          if (para.trim().startsWith('- ') || para.trim().startsWith('* ')) {
            return (
              <li key={pIndex} className="ml-4 list-disc mt-1">
                {renderFormattedText(para.replace(/^[-*]\s+/, ''))}
              </li>
            );
          }
          if (para.trim() === '') return <div key={pIndex} className="h-1" />;
          return <p key={pIndex}>{renderFormattedText(para)}</p>;
        });
      })}
    </div>
  );
}

const SUGGESTED_PROMPTS = [
  'What happens if two people order the last sandwich?',
  'How do you count rice grains that touch?',
  'Tell me about TechSearch',
  'What happened during the 2 AM Nescafe bug?',
  'Walk me through your Vehant internship',
  'Why should I hire you?',
  'What is your tech stack?',
];

const QUICK_COMMANDS = ['/projects', '/skills', '/experience', '/resume', '/github', '/contact'];

export default function AIChatAssistant({ isOpen, onClose }: AIChatAssistantProps) {
  const [messages, setMessages] = useState<Message[]>(loadMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [aiStatus, setAiStatus] = useState<'online' | 'thinking' | 'speaking' | 'listening'>('online');
  const [apiHealthCheck, setApiHealthCheck] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<Dictation | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const activeSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const micActiveRef = useRef(false);
  const finalTranscriptRef = useRef('');
  const lenis = useLenis();

  useEffect(() => {
    if (isOpen) {
      lenis?.stop();
      fetch('/api/health')
        .then((res) => {
          if (!res.ok) throw new Error('Health check failed');
          return res.json();
        })
        .then((data) => setApiHealthCheck(Boolean(data.apiConfigured)))
        .catch(() => setApiHealthCheck(false));
    } else {
      lenis?.start();
    }
  }, [isOpen, lenis]);

  const closeChat = useCallback(() => {
    micActiveRef.current = false;
    const rec = recognitionRef.current;
    recognitionRef.current = null;
    if (rec) {
      rec.onstart = rec.onend = rec.onresult = rec.onerror = null;
      rec.abort();
    }
    setIsListening(false);
    setAiStatus((status) => status === 'listening' ? 'online' : status);
    onClose();
  }, [onClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) closeChat();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, closeChat]);

  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => setApiHealthCheck(Boolean(data.apiConfigured)))
      .catch(() => setApiHealthCheck(false));

    return () => {
      window.speechSynthesis?.cancel();
      micActiveRef.current = false;
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
      try {
        activeSourceRef.current?.stop();
      } catch {
        // ignore
      }
      try {
        audioContextRef.current?.close();
      } catch {
        // ignore
      }
    };
  }, []);

  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('ai_kiran_chat_history', JSON.stringify(messages));
    } else {
      localStorage.removeItem('ai_kiran_chat_history');
    }
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const showNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice((curr) => (curr === msg ? null : curr)), 4000);
  };

  const speakResponse = (text: string, forcePlay = false) => {
    if (isMuted && !forcePlay) return;

    if (activeSourceRef.current) {
      try {
        activeSourceRef.current.stop();
      } catch {
        // ignore
      }
      activeSourceRef.current = null;
    }

    const cleanText = text.replace(/\[NAVIGATE:\w+\]/g, '').replace(/[*`#_]/g, '').trim();
    if (!cleanText) return;

    setAiStatus('speaking');

    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new ((window as VoiceWindow).webkitAudioContext ?? AudioContext)();
      }
      if (audioContextRef.current.state === 'suspended') {
        audioContextRef.current.resume();
      }
    } catch {
      // ignore
    }

    fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: cleanText }),
    })
      .then((res) => {
        if (!res.ok) throw new Error('TTS failed');
        return res.arrayBuffer();
      })
      .then((bufferData) => {
        if (isMuted && !forcePlay) {
          setAiStatus('online');
          return;
        }
        const ctx = audioContextRef.current;
        if (!ctx) {
          setAiStatus('online');
          return;
        }
        ctx.decodeAudioData(
          bufferData,
          (buffer) => {
            if (isMuted && !forcePlay) {
              setAiStatus('online');
              return;
            }
            if (activeSourceRef.current) {
              try {
                activeSourceRef.current.stop();
              } catch {
                // ignore
              }
            }
            const source = ctx.createBufferSource();
            source.buffer = buffer;
            source.connect(ctx.destination);
            source.onended = () => {
              if (activeSourceRef.current === source) {
                setAiStatus('online');
                activeSourceRef.current = null;
              }
            };
            activeSourceRef.current = source;
            source.start(0);
          },
          () => setAiStatus('online')
        );
      })
      .catch(() => setAiStatus('online'));
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    if (nextMuted) {
      try {
        activeSourceRef.current?.stop();
      } catch {
        // ignore
      }
      activeSourceRef.current = null;
      window.speechSynthesis?.cancel();
      setAiStatus('online');
    } else {
      try {
        if (!audioContextRef.current) {
          audioContextRef.current = new ((window as VoiceWindow).webkitAudioContext ?? AudioContext)();
        }
        if (audioContextRef.current.state === 'suspended') {
          audioContextRef.current.resume();
        }
      } catch {
        // ignore
      }
      speakResponse('Voice assistant active', true);
    }
  };

  const handleMicClick = () => {
    const SpeechRecognition =
      (window as VoiceWindow).SpeechRecognition || (window as VoiceWindow).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      showNotice('Voice dictation is not supported in this browser.');
      return;
    }

    if (micActiveRef.current) {
      micActiveRef.current = false;
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
      setIsListening(false);
      setAiStatus('online');
      return;
    }

    try {
      activeSourceRef.current?.stop();
    } catch {
      // ignore
    }
    activeSourceRef.current = null;
    window.speechSynthesis?.cancel();

    finalTranscriptRef.current = inputValue.trim() ? `${inputValue.trim()} ` : '';
    micActiveRef.current = true;

    try {
      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = 'en-US';

      rec.onstart = () => {
        setIsListening(true);
        setAiStatus('listening');
      };

      rec.onresult = (event) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i];
          if (result.isFinal) {
            finalTranscriptRef.current += result[0].transcript;
          } else {
            interim += result[0].transcript;
          }
        }
        setInputValue((finalTranscriptRef.current + interim).replace(/^\s+/, ''));
      };

      rec.onerror = (event) => {
        if (event.error === 'no-speech' || event.error === 'aborted') return;
        micActiveRef.current = false;
        setIsListening(false);
        setAiStatus('online');
        showNotice(`Microphone error: ${event.error}`);
      };

      rec.onend = () => {
        if (micActiveRef.current) {
          window.setTimeout(() => {
            if (!micActiveRef.current || recognitionRef.current !== rec) return;
            try {
              rec.start();
            } catch {
              // ignore
            }
          }, 300);
          return;
        }
        setIsListening(false);
        setAiStatus('online');
      };

      recognitionRef.current = rec;
      rec.start();
    } catch {
      micActiveRef.current = false;
      setIsListening(false);
      setAiStatus('online');
      showNotice('Could not start microphone.');
    }
  };

  const executeNavigationCommand = (section: string) => {
    const target = section.toLowerCase();
    if (target === 'resume') {
      window.open(portfolioData.personal.links.resume, '_blank');
      return;
    }
    if (target === 'github') {
      window.open(portfolioData.personal.links.github, '_blank');
      return;
    }
    const element = document.getElementById(target);
    if (element) {
      const mobile = window.innerWidth < 768;
      if (mobile) {
        closeChat();
        lenis?.start();
      }
      if (lenis) {
        // On desktop keep wheel scrolling locked behind the open drawer.
        lenis.scrollTo(element, { offset: -72, duration: 0.9, force: true });
      } else {
        element.scrollIntoView({ behavior: 'instant' });
      }
    }
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isTyping) return;
    setConfirmClear(false);

    const isCommand = textToSend.startsWith('/');
    const userMessage: Message = {
      id: messageId(),
      role: 'user',
      text: textToSend,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);
    setAiStatus('thinking');

    try {
      activeSourceRef.current?.stop();
    } catch {
      // ignore
    }
    activeSourceRef.current = null;
    window.speechSynthesis?.cancel();

    if (isCommand) {
      const cmd = textToSend.substring(1).trim().toLowerCase();
      const valid = ['projects', 'skills', 'resume', 'github', 'contact', 'experience', 'about'];
      if (valid.includes(cmd)) {
        window.setTimeout(() => {
          setMessages((prev) => [
            ...prev,
            {
              id: messageId(),
              role: 'model',
              text: `Jumping to **/${cmd}** now. [NAVIGATE:${cmd}]`,
              timestamp: new Date(),
            },
          ]);
          setIsTyping(false);
          setAiStatus('online');
          executeNavigationCommand(cmd);
          speakResponse(`Navigating to ${cmd}`);
        }, 350);
        return;
      }
    }

    try {
      const historyPayload = messages.map((m) => ({ role: m.role, text: m.text }));
      const botMessageId = messageId();
      setMessages((prev) => [
        ...prev,
        { id: botMessageId, role: 'model', text: '', timestamp: new Date() },
      ]);
      setIsTyping(false);

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: textToSend, history: historyPayload }),
      });

      if (!response.ok || !response.body) {
        throw new Error(`HTTP ${response.status}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let acc = '';
      setAiStatus('online');

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        const text = acc;
        setMessages((prev) =>
          prev.map((m) => (m.id === botMessageId ? { ...m, text } : m))
        );
      }

      const navMatch = acc.match(/\[NAVIGATE:(\w+)\]/);
      if (navMatch && navMatch[1]) {
        executeNavigationCommand(navMatch[1]);
      }

      speakResponse(acc);
    } catch {
      setMessages((prev) => [
        ...prev.slice(0, -1),
        {
          id: messageId(),
          role: 'model',
          text: 'Could not reach the chat API on `http://localhost:5000`. Start the backend with `cd server && npm start`, then try again.',
          timestamp: new Date(),
        },
      ]);
      setIsTyping(false);
      setAiStatus('online');
    }
  };

  const handleDownloadChat = () => {
    if (messages.length === 0) return;
    const formatted = messages
      .map((m) => {
        const sender = m.role === 'user' ? 'USER' : 'KIRAN AI';
        return `[${m.timestamp.toLocaleTimeString()}] ${sender}: ${m.text.replace(/\[NAVIGATE:\w+\]/g, '').trim()}`;
      })
      .join('\n\n');
    const blob = new Blob([formatted], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `kiran_chat_${Date.now()}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleClearConfirmed = () => {
    try {
      activeSourceRef.current?.stop();
    } catch {
      // ignore
    }
    activeSourceRef.current = null;
    window.speechSynthesis?.cancel();
    setMessages([]);
    localStorage.removeItem('ai_kiran_chat_history');
    setAiStatus('online');
    setConfirmClear(false);
  };

  const statusLabel =
    aiStatus === 'thinking'
      ? 'thinking...'
      : aiStatus === 'speaking'
      ? 'speaking...'
      : aiStatus === 'listening'
      ? 'listening...'
      : apiHealthCheck
      ? 'online'
      : 'simulation mode';

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeChat}
            className="fixed inset-0 bg-ink/45 dark:bg-black/65 z-[60]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Kiran AI chat drawer"
            className="fixed top-0 right-0 h-[100dvh] w-full sm:w-[440px] z-[70] bg-surface border-l border-hairline flex flex-col overflow-hidden text-ink"
          >
            {/* Header */}
            <div className="px-4 py-3.5 border-b border-hairline flex items-center justify-between bg-canvas shrink-0">
              <div className="flex items-center gap-3">
                <KiranAvatar size="sm" />
                <div>
                  <h2 className="font-display text-sm font-bold text-ink leading-tight">
                    Kiran AI
                  </h2>
                  <p className="font-mono text-[11px] text-signal leading-tight">
                    {statusLabel}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {messages.length > 0 && (
                  <>
                    <button
                      type="button"
                      onClick={handleDownloadChat}
                      className="p-2 rounded-[4px] text-ink-muted hover:text-ink hover:bg-surface-muted transition-colors cursor-pointer"
                      title="Download chat log"
                      aria-label="Download chat log"
                    >
                      <FiDownload className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClear((prev) => !prev)}
                      className="p-2 rounded-[4px] text-ink-muted hover:text-accent hover:bg-surface-muted transition-colors cursor-pointer"
                      title="Clear chat"
                      aria-label="Clear chat"
                    >
                      <FiTrash2 className="w-4 h-4" />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={toggleMute}
                  className="p-2 rounded-[4px] text-ink-muted hover:text-ink hover:bg-surface-muted transition-colors cursor-pointer"
                  title={isMuted ? 'Unmute voice' : 'Mute voice'}
                  aria-label={isMuted ? 'Unmute voice' : 'Mute voice'}
                >
                  {isMuted ? <FiVolumeX className="w-4 h-4" /> : <FiVolume2 className="w-4 h-4" />}
                </button>

                <button
                  type="button"
                  onClick={closeChat}
                  className="p-2 rounded-[4px] text-ink-muted hover:text-ink hover:bg-surface-muted transition-colors cursor-pointer"
                  title="Close"
                  aria-label="Close chat"
                >
                  <FiX className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Inline clear confirmation */}
            {confirmClear && (
              <div className="px-4 py-2.5 border-b border-hairline bg-surface-muted flex items-center justify-between text-xs">
                <span className="text-ink">Clear conversation history?</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="px-2 py-1 text-ink-muted hover:text-ink cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleClearConfirmed}
                    className="px-2.5 py-1 rounded-[3px] bg-accent text-accent-ink font-medium cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              </div>
            )}

            {/* Inline notice */}
            {notice && (
              <div className="px-4 py-2 border-b border-hairline bg-surface-muted font-mono text-[11px] text-accent">
                {notice}
              </div>
            )}

            {/* Messages area */}
            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto p-4 space-y-5 ai-chat-scrollbar"
            >
              {messages.length === 0 ? (
                <div className="py-6 space-y-7">
                  <div className="space-y-2">
                    <h3 className="font-display text-xl font-bold text-ink">
                      Hey, I&apos;m Kiran.
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      Ask me how a café launch turned into a 2 AM Wi-Fi mystery, or
                      type /projects to see what I’ve built.
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-4 border-t border-hairline">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      Quick commands
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_COMMANDS.map((cmd) => (
                        <button
                          key={cmd}
                          type="button"
                          onClick={() => handleSendMessage(cmd)}
                          className="font-mono text-[11px] px-2.5 py-1 rounded-[3px] border border-hairline bg-canvas text-ink hover:border-accent hover:text-accent transition-colors cursor-pointer"
                        >
                          {cmd}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-4 border-t border-hairline">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      Try asking
                    </p>
                    <div className="divide-y divide-hairline border-t border-hairline">
                      {SUGGESTED_PROMPTS.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => handleSendMessage(prompt)}
                          className="w-full py-2.5 text-left text-sm text-ink hover:text-accent transition-colors cursor-pointer flex items-center justify-between"
                        >
                          <span>{prompt}</span>
                          <span className="font-mono text-xs text-ink-muted">→</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                messages.map((msg) => {
                  const isUser = msg.role === 'user';
                  return (
                    <div
                      key={msg.id}
                      className={`flex items-start gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      {!isUser && <KiranAvatar size="sm" />}
                      <div
                        className={`max-w-[82%] px-3.5 py-2.5 rounded-[4px] border text-sm leading-relaxed ${
                          isUser
                            ? 'bg-canvas border-ink/25 text-ink'
                            : 'bg-surface-muted border-hairline text-ink'
                        }`}
                      >
                        {isUser ? (
                          <p className="whitespace-pre-wrap">{msg.text}</p>
                        ) : msg.text === '' ? (
                          <div className="flex items-center justify-center h-5 w-10">
                            <div className="dot-flashing" />
                          </div>
                        ) : (
                          <MarkdownMessage text={msg.text} />
                        )}
                      </div>
                    </div>
                  );
                })
              )}

              {isTyping && (
                <div className="flex items-start gap-2.5">
                  <KiranAvatar size="sm" />
                  <div className="px-4 py-3 rounded-[4px] bg-surface-muted border border-hairline">
                    <div className="flex items-center justify-center w-10">
                      <div className="dot-flashing" />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
              }}
              className="p-3.5 border-t border-hairline bg-canvas flex items-center gap-2 shrink-0"
            >
              <button
                type="button"
                onClick={handleMicClick}
                className={`p-2.5 rounded-[4px] border transition-colors cursor-pointer shrink-0 ${
                  isListening
                    ? 'border-accent bg-accent text-accent-ink'
                    : 'border-hairline bg-surface text-ink-muted hover:text-ink hover:border-ink'
                }`}
                aria-label={isListening ? 'Stop voice input' : 'Start voice input'}
                title={isListening ? 'Stop voice input' : 'Start voice input'}
              >
                <FiMic className="w-4 h-4" />
              </button>

              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={isListening ? 'Listening...' : 'Ask about my work or type /projects'}
                className="flex-1 min-w-0 px-3 py-2.5 rounded-[4px] border border-hairline bg-surface text-sm text-ink placeholder:text-ink-muted/70 focus:outline-none focus:border-accent transition-colors"
              />

              <button
                type="submit"
                disabled={!inputValue.trim() || isTyping || isListening}
                className="p-2.5 rounded-[4px] bg-accent text-accent-ink hover:opacity-90 active:scale-[0.97] transition-[opacity,transform] disabled:opacity-40 disabled:pointer-events-none cursor-pointer shrink-0"
                aria-label="Send message"
                title="Send message"
              >
                <FiSend className="w-4 h-4" />
              </button>
            </form>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
