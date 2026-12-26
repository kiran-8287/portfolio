import { useEffect, useState } from 'react';

export function useTypewriter(
    phrases: string[],
    typeSpeed = 58,
    deleteSpeed = 30,
    pauseMs = 1400
) {
    const [phraseIdx, setPhraseIdx] = useState(0);
    const [charIdx, setCharIdx] = useState(0);
    const [deleting, setDeleting] = useState(false);
    const phrase = phrases[phraseIdx] ?? '';

    useEffect(() => {
        if (!phrases.length) return;
        const complete = charIdx >= phrase.length;
        const delay = deleting ? deleteSpeed : complete ? pauseMs : typeSpeed;
        const timer = setTimeout(() => {
            if (deleting && charIdx <= 1) {
                setCharIdx(0);
                setDeleting(false);
                setPhraseIdx((i) => (i + 1) % phrases.length);
            } else if (!deleting && complete) {
                setDeleting(true);
            } else {
                setCharIdx((i) => i + (deleting ? -1 : 1));
            }
        }, delay);
        return () => clearTimeout(timer);
    }, [charIdx, deleting, phrase, phrases.length, typeSpeed, deleteSpeed, pauseMs]);

    return phrase.slice(0, charIdx);
}
