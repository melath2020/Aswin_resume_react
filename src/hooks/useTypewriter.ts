import { useEffect, useState } from 'react';

export function useTypewriter(words: string[], periodMs = 2000) {
  const [text, setText] = useState('');
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[loopNum % words.length];
    const delta = isDeleting ? (300 - Math.random() * 100) / 2 : 300 - Math.random() * 100;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        const next = current.substring(0, text.length + 1);
        setText(next);
        if (next === current) {
          setTimeout(() => setIsDeleting(true), periodMs);
        }
      } else {
        const next = current.substring(0, text.length - 1);
        setText(next);
        if (next === '') {
          setIsDeleting(false);
          setLoopNum((n) => n + 1);
        }
      }
    }, delta);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, loopNum, words, periodMs]);

  return text;
}
