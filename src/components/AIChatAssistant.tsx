import { memo, useLayoutEffect, useState, useEffect, useRef, useCallback } from 'react';
import { usePortfolioDialog } from '../hooks/usePortfolioDialog';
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
import kiran from '../data/kiran.json';
import { portfolioData } from '../data/portfolio';
import { RobotDrawing } from './StudioRobot';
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

// Only an explicit visitor request can move the page or open a link.
const destinations = new Set(['projects', 'skills', 'resume', 'github', 'contact', 'experience', 'education', 'about']);
function navigationRequest(input: string) {
  const text = input.trim().toLowerCase().replace(/[.!?]+$/, '');
  const match = text.match(/^(?:\/|(?:please )?(?:go to|take me to|navigate to|open|show me) (?:the |your )?)([a-z]+)(?: section| page)?$/);
  const target = match?.[1];
  if (target === 'work') return 'projects';
  if (target === 'stack') return 'skills';
  return target && destinations.has(target) ? target : null;
}

function cleanReply(text: string) {
  return text.replace(/\[NAVIGATE:[^\]]*(?:\]|$)/gi, '').trim();
}

function loadMessages(): Message[] {
  try {
    const saved: Message[] = JSON.parse(localStorage.getItem('ai_kiran_chat_history') ?? '[]');
    return saved.filter(m => m && typeof m.text === 'string' && (m.role === 'model' || m.role === 'user'))
      .map(m => ({ ...m, text: m.role === 'model' ? cleanReply(m.text) : m.text, timestamp: new Date(m.timestamp) }))
      .filter(m => m.text);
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

const KiranAvatar = memo(function KiranAvatar({ size = 'md' }: { size?: 'sm' | 'md' }) {
  return <div className={'kiran-bot ' + size}><RobotDrawing pose="ready" heart={false} /></div>;
});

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

const MarkdownMessage = memo(function MarkdownMessage({ text }: { text: string }) {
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
});

const suggestions = new Map([
  ['Walk me through your Vehant internship',
    'As an SDE intern at Vehant Technologies, I built a tool to generate synthetic X-ray scans. I worked on the Python and Node.js pipeline for raw scan data and the React interface for editing bag regions.\n\n' + kiran.stories.workers.payoff],
  ['What happens if two people order the last sandwich?', kiran.stories.sandwich.payoff],
  ['How did you fix the 2 AM Wi-Fi bug?', kiran.stories.cafe.setup + '\n\n' + kiran.stories.cafe.payoff],
]);
const SUGGESTED_PROMPTS = Array.from(suggestions.keys());

const QUICK_COMMANDS = ['/projects', '/experience', '/resume', '/contact'];

export default function AIChatAssistant({ isOpen, onClose }: AIChatAssistantProps) {
  const [messages, setMessages] = useState<Message[]>(loadMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [aiStatus, setAiStatus] = useState<'online' | 'thinking' | 'speaking' | 'listening'>('online');
  const [apiHealthCheck, setApiHealthCheck] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  const log = useRef<HTMLDivElement>(null);
  const followLatest = useRef(true);
  const [compact, setCompact] = useState(() => matchMedia('(max-width: 767px)').matches);
  useEffect(() => {
    const media = matchMedia('(max-width: 767px)');
    const resize = () => setCompact(media.matches);
    media.addEventListener('change', resize);
    return () => media.removeEventListener('change', resize);
  }, []);
  const recognitionRef = useRef<Dictation | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const activeSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const micActiveRef = useRef(false);
  const finalTranscriptRef = useRef('');
  const lenis = useLenis();
  const dialog = usePortfolioDialog(isOpen, compact);
  const speechVersion = useRef(0);
  const request = useRef<AbortController | null>(null);
  const stopSpeech = useCallback(() => {
    speechVersion.current++;
    activeSourceRef.current?.stop();
    activeSourceRef.current = null;
    window.speechSynthesis?.cancel();
    setAiStatus('online');
  }, []);

  const stopChat = useCallback(() => {
    stopSpeech();
    request.current?.abort();
    request.current = null;
    setIsTyping(false);
    micActiveRef.current = false;
    const rec = recognitionRef.current;
    recognitionRef.current = null;
    if (rec) {
      rec.onstart = rec.onend = rec.onresult = rec.onerror = null;
      rec.abort();
    }
    setIsListening(false);
    setConfirmClear(false);
  }, [stopSpeech]);

  const closeChat = useCallback(() => {
    stopChat();
    setMessages(list => list.filter(m => m.text));
    onClose();
  }, [onClose, stopChat]);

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
    if (isTyping) return;
    try {
      if (messages.length) localStorage.setItem('ai_kiran_chat_history', JSON.stringify(messages));
      else localStorage.removeItem('ai_kiran_chat_history');
    } catch {
      // Chat remains usable when storage is unavailable.
    }
  }, [messages, isTyping]);

  useLayoutEffect(() => {
    if (!isOpen) followLatest.current = true;
    const el = log.current;
    if (isOpen && el && followLatest.current) el.scrollTop = messages.length ? el.scrollHeight : 0;
  }, [messages, isOpen, compact]);

  useEffect(() => {
    const el = log.current;
    if (!isOpen || !el) return;
    const resize = new ResizeObserver(() => {
      if (followLatest.current && !el.querySelector('.kiran-welcome')) el.scrollTop = el.scrollHeight;
    });
    resize.observe(el);
    return () => resize.disconnect();
  }, [isOpen]);

  const showNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice((curr) => (curr === msg ? null : curr)), 4000);
  };

  const speakResponse = (text: string, forcePlay = false) => {
    if (!dialog.current?.open || (isMuted && !forcePlay)) return;
    const version = ++speechVersion.current;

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
        if (version !== speechVersion.current) return;
        const ctx = audioContextRef.current;
        if (!ctx) {
          setAiStatus('online');
          return;
        }
        ctx.decodeAudioData(
          bufferData,
          (buffer) => {
            if (version !== speechVersion.current) return;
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
          () => { if (version === speechVersion.current) setAiStatus('online'); }
        );
      })
      .catch(() => { if (version === speechVersion.current) setAiStatus('online'); });
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    if (nextMuted) {
      speechVersion.current++;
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

    stopSpeech();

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
              micActiveRef.current = false;
              setIsListening(false);
              setAiStatus('online');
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
    if (target === 'education' || target === 'experience') {
      window.dispatchEvent(new CustomEvent('portfolio:route', { detail: target }));
    }
    const element = document.getElementById(target);
    if (element) {
      closeChat();
      requestAnimationFrame(() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (lenis && !reduced) lenis.scrollTo(element, { offset: -72, duration: .9, force: true });
        else element.scrollIntoView({ behavior: 'instant' });
      });
    }
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isTyping || isListening || request.current) return;
    followLatest.current = true;
    setConfirmClear(false);

    stopSpeech();
    const cmd = navigationRequest(textToSend);
    const userMessage: Message = {
      id: messageId(),
      role: 'user',
      text: textToSend,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    const answer = /^(?:hi+|hey+|hello+|hiya|howdy|good (?:morning|afternoon|evening))(?:[ ,]+(?:there|kiran(?: ai)?))?[!.?\s]*$/i.test(textToSend.trim())
      ? 'Hi! I’m Kiran AI. What would you like to know about Sai Kiran?'
      : suggestions.get(textToSend.trim());
    if (answer) {
      setMessages(prev => [...prev, { id: messageId(), role: 'model', text: answer, timestamp: new Date() }]);
      speakResponse(answer);
      return;
    }

    if (cmd) {
      setMessages(prev => [...prev, {
        id: messageId(), role: 'model', timestamp: new Date(),
        text: `Opening **/${cmd}**.`,
      }]);
      executeNavigationCommand(cmd);
      return;
    }

    setIsTyping(true);
    setAiStatus('thinking');
    const controller = new AbortController();
    request.current = controller;
    let frame = 0;
    const timeout = window.setTimeout(() => controller.abort('timeout'), 14000);
    try {
      const historyPayload = messages.slice(-8).map(m => ({ role: m.role, text: m.text.slice(0, 1200) }));
      const botMessageId = messageId();
      setMessages((prev) => [
        ...prev,
        { id: botMessageId, role: 'model', text: '', timestamp: new Date() },
      ]);

      const response = await fetch('/api/chat', {
        signal: controller.signal,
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
      const render = () => {
        frame = 0;
        const text = cleanReply(acc);
        if (!controller.signal.aborted) {
          setMessages(prev => prev.map(m => m.id === botMessageId ? { ...m, text } : m));
        }
      };
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const first = !acc;
        acc += decoder.decode(value, { stream: true });
        if (first && acc) {
          clearTimeout(timeout);
          setAiStatus('online');
          render();
        } else if (!frame) frame = requestAnimationFrame(render);
      }

      if (controller.signal.aborted) return;
      acc += decoder.decode();
      if (!acc.trim()) throw new Error('Empty response');
      acc = cleanReply(acc) || 'What would you like to know about Kiran?';
      cancelAnimationFrame(frame);
      render();
      speakResponse(acc);
    } catch {
      if (request.current !== controller || (controller.signal.aborted && controller.signal.reason !== 'timeout')) return;
      setMessages((prev) => [
        ...prev.slice(0, -1),
        {
          id: messageId(),
          role: 'model',
          text: 'I couldn’t connect just now. Try again, or type /contact to write to Sai Kiran directly.',
          timestamp: new Date(),
        },
      ]);
      setAiStatus('online');
    } finally {
      clearTimeout(timeout);
      cancelAnimationFrame(frame);
      if (request.current === controller) {
        request.current = null;
        setIsTyping(false);
      }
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
    stopChat();
    setMessages([]);
    followLatest.current = true;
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
      : 'Limited connection';

  return (
    <dialog className="kiran-dialog" ref={dialog} aria-label="Kiran AI chat drawer" closedby="closerequest"
      onCancel={event => { event.preventDefault(); closeChat(); }}>
      <div className="kiran-panel" data-status={aiStatus}>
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
              ref={log} data-lenis-prevent tabIndex={0} aria-label="Conversation"
              onScroll={({ currentTarget: el }) => {
                followLatest.current = el.scrollHeight - el.clientHeight - el.scrollTop < 40;
              }}
              className="flex-1 overflow-y-auto p-5 space-y-5 ai-chat-scrollbar" role="log"
            >
              {messages.length === 0 ? (
                <div className="kiran-welcome">
                  <KiranAvatar />
                  <h3>Pull up a <em>chair.</em></h3>
                  <p>I’m Kiran’s AI desk companion. Ask me about his projects, campus life or internship.</p>
                  <div className="kiran-commands">
                    {QUICK_COMMANDS.map(cmd => (
                      <button key={cmd} type="button" onClick={() => handleSendMessage(cmd)}>{cmd}</button>
                    ))}
                  </div>
                  <div className="space-y-2.5">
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

              {isTyping && messages.at(-1)?.role === 'user' && (
                <div className="flex items-start gap-2.5">
                  <KiranAvatar size="sm" />
                  <div className="px-4 py-3 rounded-[4px] bg-surface-muted border border-hairline">
                    <div className="flex items-center justify-center w-10">
                      <div className="dot-flashing" />
                    </div>
                  </div>
                </div>
              )}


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
                disabled={isTyping} onClick={handleMicClick}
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
                aria-label="Message Kiran AI" value={inputValue}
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
      </div>
    </dialog>
  );
}
