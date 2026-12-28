'use client';
import { useEffect, useRef, useState } from 'react';
import styles from '../VoiceAssistant.module.css';

const MicIcon = () => (
  <svg
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth='2'
    strokeLinecap='round'
    strokeLinejoin='round'>
    <rect x='9' y='3' width='6' height='11' rx='3' />
    <path d='M5 11a7 7 0 0 0 14 0M12 18v3' />
  </svg>
);

type Msg = { role: 'user' | 'assistant'; text: string };

const FAQ: { keys: string[]; answer: string }[] = [
  {
    keys: [
      'hi',
      'hello',
      'hey',
      'hai',
      'hii',
      'heyy',
      'good morning',
      'good afternoon',
      'good evening',
    ],
    answer:
      "Hi there! Welcome to Aswin's portfolio. Feel free to ask me about his skills, experience, projects, or contact details!",
  },
  {
    keys: [
      'who are you',
      'who is aswin',
      'about',
      'yourself',
      'introduce',
      'profile',
    ],
    answer:
      'Aswin is a frontend engineer who started in graphic design and multimedia and now builds modern web applications and composable commerce products.',
  },
  {
    keys: [
      'stack',
      'tech stack',
      'technology',
      'react',
      'next',
      'nextjs',
      'typescript',
      'javascript',
      'html',
      'css',
      'tailwind',
      'redux',
      'zustand',
      'tanstack',
      'react query',
      'mui',
      'material ui',
      'chartjs',
      'chart.js',
      'rest api',
      'api integration',
      'frontend',
      'backend',
      'mern',
      'node',
      'express',
      'mongodb',
      'skills',
      'tools',
      'languages',
      'frameworks',
      'libraries',
      'git',
      'github',
      'bitbucket',
      'vite',
      'vercel',
      'cognito',
      'authentication',
      'microsoft sso',
      'commercetools',
      'fluent commerce',
      'shopify',
      'vtex',
      'bigcommerce',
      'emporix',
      'headless commerce',
      'composable commerce',
      'ecommerce',
      'claude',
      'debugging',
      'responsive design',
      'component development',
      'state management',
      'performance optimization',
      'problem solving',
    ],
    answer:
      'His technical skills include HTML5, CSS3, JavaScript, TypeScript, React.js, Next.js, Tailwind CSS, Redux, Zustand, TanStack Query, Material UI, Chart.js, Node.js, Express.js, MongoDB, REST API integration, authentication, and responsive web development. He also has experience with Git, Bitbucket, Vite, Vercel, AWS Cognito, and Microsoft SSO. In the commerce domain, he has experience with commercetools, Fluent Commerce, Shopify, VTEX, BigCommerce, and Emporix, including headless and composable commerce architectures. He also practices AI-assisted development (AIDD) using AI coding tools while maintaining strong fundamentals in software engineering, debugging, code reviews, and problem-solving.',
  },
  {
    keys: [
      'commercetools',
      'headless',
      'composable',
      'coveo',
      'amplience',
      'contentstack',
      'bff',
      'ecommerce',
    ],
    answer:
      'He works with composable commerce technologies, including commercetools, BFF architecture, Coveo, Amplience and Contentstack.',
  },
  {
    keys: ['experience', 'years', 'how long', 'career', 'professional'],
    answer:
      'He has over four years of professional experience in frontend development, building React and Next.js applications.',
  },
  {
    keys: [
      'company',
      'ayata',
      'job',
      'employer',
      'where does he work',
      'currently working',
    ],
    answer:
      'He currently works at Ayata Commerce in Kochi, Kerala, as a Software Developer focused on React.js.',
  },
  {
    keys: ['the bridge', 'bridge', 'dashboard', 'service management'],
    answer:
      'The Bridge is a service management dashboard built with React, TypeScript and Tailwind CSS. It helps users manage incidents and service requests.',
  },
  {
    keys: [
      'thank you',
      'thanks',
      'thankyou',
      'thx',
      'ok thankyou',
      'okay thanks',
      'ok',
    ],
    answer:
      "You're welcome! Thanks for visiting Aswin's portfolio. Have a great day!",
  },
  {
    keys: ['invotool', 'invoice', 'billing'],
    answer:
      'Invotool is an invoice generation product. You can explore it through the experience section of his portfolio.',
  },
  {
    keys: [
      'projects',
      'built',
      'developed',
      'applications',
      'portfolio projects',
    ],
    answer:
      'Aswin has worked on frontend applications, composable commerce solutions, internal dashboards and invoice generation tools. Explore the Projects and Experience sections of his portfolio for more details.',
  },
  {
    keys: [
      'ai',
      'artificial intelligence',
      'development philosophy',
      'ai development',
    ],
    answer:
      'Aswin believes in AI-assisted, human-led engineering. He uses AI to improve productivity while emphasizing strong technical fundamentals, code quality and problem-solving skills.',
  },
  {
    keys: [
      'freelance',
      'available',
      'hire',
      'hiring',
      'availability',
      'collaboration',
      'work with',
    ],
    answer:
      'Interested in working with Aswin? For freelance enquiries and collaborations, call +91 9846932069 or WhatsApp +91 8304802069 directly.',
  },
  {
    keys: ['contact', 'email', 'reach', 'mail', 'phone', 'call', 'whatsapp'],
    answer:
      'You can reach him by email at aswinsudhakaran98@gmail.com, call +91 9846932069, WhatsApp +91 8304802069, or through the contact section of this site.',
  },
  {
    keys: [
      'education',
      'degree',
      'college',
      'study',
      'university',
      'qualification',
    ],
    answer:
      'He holds a BMMC degree from the University of Calicut, graduating in 2019.',
  },
  {
    keys: ['frontend', 'front end', 'specialization', 'speciality'],
    answer:
      'He specializes in frontend development, particularly React.js, Next.js, TypeScript, reusable components and responsive user interfaces.',
  },
  {
    keys: ['backend', 'api', 'integration', 'rest api', 'authentication'],
    answer:
      'He has experience integrating REST APIs, handling authentication, managing application state, data fetching and error handling.',
  },
  {
    keys: ['git', 'github', 'bitbucket', 'gitlab', 'version control', 'jira'],
    answer:
      'He uses Git, GitHub, Bitbucket, GitLab and Jira for version control, collaboration and project management.',
  },
  {
    keys: ['design', 'responsive', 'ui', 'ux', 'interface', 'mobile'],
    answer:
      'He builds responsive, reusable and user-friendly interfaces using React, TypeScript, Tailwind CSS and component-based architecture.',
  },
  {
    keys: [
      'contact',
      'contact details',
      'contact number',
      'phone',
      'phone number',
      'mobile number',
      'mobile',
      'number',
      'call',
      'email',
      'email address',
      'mail',
      'reach',
      'whatsapp',
      'get in touch',
    ],
    answer:
      'You can reach Aswin by email at aswinsudhakaran98@gmail.com, call +91 9846932069, or WhatsApp +91 8304802069. You can also use the contact form on this website.',
  },
  {
    keys: ['agile', 'scrum', 'methodology', 'teamwork', 'team'],
    answer:
      'He works with Agile development practices, collaborating with designers, backend developers and project teams.',
  },
];

const FALLBACK =
  "I'm not sure about that. Try asking about his skills, experience, projects, AI development or contact details.";

const SUGGESTIONS = [
  'Tell me about Aswin',
  "What's his tech stack?",
  'How much experience does he have?',
  'How does he use AI in development?',
  'How can I contact him?',
];

function answer(q: string): string | null {
  const text = q.toLowerCase().trim();

  // 1. Contact intent gets highest priority
  const contactKeywords = [
    'contact',
    'contact number',
    'phone',
    'phone number',
    'mobile number',
    'mobile',
    'call',
    'whatsapp',
    'reach',
    'get in touch',
    'email',
    'hire',
  ];

  if (contactKeywords.some((keyword) => text.includes(keyword))) {
    return 'You can contact Aswin directly at +91 9846932069. For WhatsApp, reach him at +91 8304802069. You can also email him at aswinsudhakaran98@gmail.com.';
  }

  // 2. Greeting
  if (/^(hi|hii|hai|hello|hey|heyy)[!. ]*$/i.test(text)) {
    return "Hi there! Welcome to Aswin's portfolio. Feel free to ask me about his skills, experience, projects, or contact details!";
  }

  // 3. Match FAQ
  let best = { score: 0, answer: FALLBACK };

  for (const f of FAQ) {
    const score = f.keys.filter((k) => text.includes(k)).length;

    if (score > best.score) {
      best = { score, answer: f.answer };
    }
  }

  // Return null when no FAQ matches
  return best.score > 0 ? best.answer : null;
}

function cleanTextForSpeech(text: string): string {
  return (
    text
      // Remove fenced code blocks
      .replace(/```[\s\S]*?```/g, ' ')

      // Remove inline code formatting
      .replace(/`([^`]+)`/g, '$1')

      // Remove block comments
      .replace(/\/\*[\s\S]*?\*\//g, ' ')

      // Remove HTML/JSX tags
      .replace(/<[^>]*>/g, ' ')

      // Remove Markdown links but retain their labels
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')

      // Remove Markdown headings
      .replace(/^\s*#{1,6}\s*/gm, '')

      // Remove bold and italic formatting
      .replace(/\*\*(.*?)\*\*/g, '$1')
      .replace(/__(.*?)__/g, '$1')
      .replace(/\*(.*?)\*/g, '$1')
      .replace(/_(.*?)_/g, '$1')

      // Remove URLs
      .replace(/https?:\/\/\S+/gi, ' ')

      // Remove unwanted special characters
      .replace(/[#$*_~|<>{}\[\]\\\/`]/g, ' ')

      // Remove repeated punctuation
      .replace(/([!?.,])\1+/g, '$1')

      // Normalize spaces
      .replace(/\s+/g, ' ')
      .trim()
  );
}

export default function VoiceAssistant() {
  const [open, setOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const [hasMic, setHasMic] = useState(false);
  const [input, setInput] = useState('');
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [speaking, setSpeaking] = useState(false);
  const [thinking, setThinking] = useState(false);
  const recRef = useRef<any>(null);
  const logRef = useRef<HTMLDivElement>(null);

  function cleanChatResponse(text: string): string {
    return (
      text
        // Remove code blocks
        .replace(/```[\s\S]*?```/g, ' ')

        // Convert Markdown links to readable text
        .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '$1')

        // Remove Markdown headings
        .replace(/^\s*#{1,6}\s*/gm, '')

        // Remove bold and italic formatting
        .replace(/\*\*(.*?)\*\*/g, '$1')
        .replace(/__(.*?)__/g, '$1')
        .replace(/\*(.*?)\*/g, '$1')
        .replace(/_(.*?)_/g, '$1')

        // Remove bullet and numbered list markers
        .replace(/^\s*[-*+]\s+/gm, '')
        .replace(/^\s*\d+[.)]\s+/gm, '')

        // Remove unwanted Markdown and special characters
        .replace(/[`~#>|\\]/g, '')

        // Remove repeated spaces and blank lines
        .replace(/[ \t]+/g, ' ')
        .replace(/\n{2,}/g, '\n')
        .trim()
    );
  }

  async function ask(q: string) {
    const question = q.trim();

    if (!question || thinking) return;

    setMsgs((m) => [...m, { role: 'user', text: question }]);

    setThinking(true);

    let finalAnswer: string;

    try {
      // 1. Call Gemini FIRST
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question }),
      });

      if (!response.ok) {
        throw new Error('Gemini API unavailable');
      }

      const data = await response.json();

      if (!data.answer || typeof data.answer !== 'string') {
        throw new Error('Invalid Gemini response');
      }

      finalAnswer = cleanChatResponse(data.answer);
    } catch (error) {
      console.error('Gemini error:', error);

      // 2. Gemini fails: check existing FAQ
      finalAnswer = cleanChatResponse(answer(question) ?? FALLBACK);
    }

    // 3. Display and speak response
    setMsgs((m) => [...m, { role: 'assistant', text: finalAnswer }]);

    setThinking(false);
    speak(finalAnswer);
  }

  function speak(text: string) {
    if (!('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel();

    // Clean AI response before speech
    const spokenText = cleanTextForSpeech(text);

    if (!spokenText) return;

    const voices = window.speechSynthesis.getVoices();

    // Prefer female Indian English voices
    const femaleVoiceKeywords = [
      'female',
      'woman',
      'heera',
      'priya',
      'kalpana',
    ];

    const selectedVoice =
      voices.find(
        (voice) =>
          voice.lang.toLowerCase() === 'en-in' &&
          femaleVoiceKeywords.some((keyword) =>
            voice.name.toLowerCase().includes(keyword),
          ),
      ) ||
      voices.find(
        (voice) =>
          voice.lang.toLowerCase().startsWith('en') &&
          femaleVoiceKeywords.some((keyword) =>
            voice.name.toLowerCase().includes(keyword),
          ),
      ) ||
      voices.find((voice) => voice.lang.toLowerCase() === 'en-in') ||
      voices.find((voice) => voice.lang.toLowerCase().startsWith('en'));

    const utterance = new SpeechSynthesisUtterance(spokenText);

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    utterance.lang = 'en-IN';
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }

  function stopSpeaking() {
    window.speechSynthesis?.cancel();
    setSpeaking(false);
  }

  useEffect(() => {
    const SR =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    if (SR) {
      const rec = new SR();
      rec.lang = 'en-IN';
      rec.interimResults = false;
      rec.onresult = (e: any) => ask(e.results[0][0].transcript);
      rec.onend = () => setListening(false);
      rec.onerror = () => setListening(false);
      recRef.current = rec;
      setHasMic(true);
    }
    return () => window.speechSynthesis?.cancel();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [msgs]);

  function toggleMic() {
    if (listening) return recRef.current?.stop();
    window.speechSynthesis?.cancel();
    try {
      recRef.current?.start();
      setListening(true);
    } catch {}
  }

  return (
    <div className={styles.root}>
      {open && (
        <div
          className={styles.panel}
          role='dialog'
          aria-label='Voice assistant'>
          <div className={styles.header}>
            <span>Ask about Aswin</span>
            <span className={styles.status}>
              {listening && 'Listening…'}
              {speaking && (
                <>
                  <span className={styles.bars} aria-hidden='true'>
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <button
                    type='button'
                    className={styles.stop}
                    onClick={stopSpeaking}>
                    Stop
                  </button>
                </>
              )}
            </span>
          </div>

          <div ref={logRef} className={styles.log} aria-live='polite'>
            {msgs.length === 0 && (
              <p className={styles.hint}>
                {hasMic
                  ? 'Tap the mic, or pick a question below.'
                  : 'Pick a question below or type one.'}
              </p>
            )}
            {msgs.map((m, i) => (
              <div
                key={i}
                className={`${styles.msg} ${m.role === 'user' ? styles.user : styles.assistant}`}>
                {m.text}
              </div>
            ))}
            {thinking && (
              <div
                className={`${styles.msg} ${styles.assistant}`}
                aria-label='Thinking'>
                <span className={styles.dots}>
                  <i />
                  <i />
                  <i />
                </span>
              </div>
            )}
          </div>

          <div className={styles.chips}>
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type='button'
                className={styles.chip}
                onClick={() => ask(s)}>
                {s}
              </button>
            ))}
          </div>

          <form
            className={styles.form}
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
              setInput('');
            }}>
            {hasMic && (
              <button
                type='button'
                onClick={toggleMic}
                aria-label={listening ? 'Stop listening' : 'Speak'}
                className={`${styles.mic} ${listening ? styles.rec : ''}`}>
                <MicIcon />
              </button>
            )}
            <input
              className={styles.input}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='Type a question'
              aria-label='Question'
            />
          </form>
        </div>
      )}

      <button
        type='button'
        className={styles.fab}
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close voice assistant' : 'Open voice assistant'}>
        {open ? <span style={{ fontSize: 20 }}>✕</span> : <MicIcon />}
      </button>
    </div>
  );
}
