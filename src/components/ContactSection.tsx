import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  AlertTriangle,
  Check,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Send,
  Tag,
  User,
  X,
} from 'lucide-react';
import { CONTACT_CONTENT } from '../data/portfolioContent';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface FormState {
  name: string;
  email: string;
  number: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  number: '',
  subject: '',
  message: '',
};

type FieldKey = keyof FormState;

const SIGNAL_NODES: {
  key: FieldKey;
  label: string;
  hex: string;
  angleDeg: number;
  Icon: typeof User;
}[] = [
  { key: 'name', label: CONTACT_CONTENT.placeholders.name, hex: '#38bdf8', angleDeg: -90, Icon: User },
  { key: 'email', label: CONTACT_CONTENT.placeholders.email, hex: '#2dd4bf', angleDeg: -18, Icon: Mail },
  { key: 'number', label: CONTACT_CONTENT.placeholders.number, hex: '#a78bfa', angleDeg: 54, Icon: Phone },
  { key: 'subject', label: CONTACT_CONTENT.placeholders.subject, hex: '#f472b6', angleDeg: 126, Icon: Tag },
  { key: 'message', label: CONTACT_CONTENT.placeholders.message, hex: '#fb923c', angleDeg: 198, Icon: MessageSquare },
];

const DISH_CENTER = 190;
const DISH_RADIUS = 132;

function nodePos(angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: DISH_CENTER + Math.cos(rad) * DISH_RADIUS,
    y: DISH_CENTER + Math.sin(rad) * DISH_RADIUS,
  };
}

export function ContactSection({ replayKey = 0 }: { replayKey?: number }) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [focusedField, setFocusedField] = useState<FieldKey | null>(null);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [toastKey, setToastKey] = useState(0);
  const [toastPaused, setToastPaused] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { ref: revealRef, revealed, animKey } = useScrollReveal(0.12, replayKey);
  const timerRef = useRef<number | null>(null);
  const remainingRef = useRef<number>(4200);
  const startedAtRef = useRef<number>(0);
  const inputRefs = useRef<Record<FieldKey, HTMLInputElement | HTMLTextAreaElement | null>>({
    name: null,
    email: null,
    number: null,
    subject: null,
    message: null,
  });

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!toastVisible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setToastVisible(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [toastVisible]);

  useEffect(() => {
    if (!toastVisible) return;
    if (toastPaused) {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      const elapsed = Date.now() - startedAtRef.current;
      remainingRef.current = Math.max(400, remainingRef.current - elapsed);
      return;
    }
    startedAtRef.current = Date.now();
    timerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, remainingRef.current);
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [toastVisible, toastPaused, toastKey]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setToastPaused(false);
    remainingRef.current = 4200;
    setToastKey((k) => k + 1);
    setToastVisible(true);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === 'number') {
      const digits = value.replace(/\D/g, '').slice(0, 10);
      const formatted =
        digits.length > 5
          ? `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`
          : digits.length > 0
            ? `+91 ${digits}`
            : '';
      setForm((prev) => ({ ...prev, number: formatted }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const focusInput = (key: FieldKey) => {
    setFocusedField(key);
    inputRefs.current[key]?.focus();
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanedNumber = form.number.replace(/\s/g, '');

    if (!form.name || !form.email || !form.number || !form.subject || !form.message) {
      showToast(CONTACT_CONTENT.messages.missingFields);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      showToast(CONTACT_CONTENT.messages.invalidEmail);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(CONTACT_CONTENT.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, number: cleanedNumber }),
      });

      const data = await response.json().catch(() => null);
      if (response.status === 200 || response.ok || data?.success) {
        showToast(CONTACT_CONTENT.messages.success);
        setForm(INITIAL_FORM);
      } else {
        showToast(CONTACT_CONTENT.messages.failed);
      }
    } catch {
      showToast(CONTACT_CONTENT.messages.failed);
    } finally {
      setSubmitting(false);
    }
  };

  const filledCount = SIGNAL_NODES.filter((n) => form[n.key].trim().length > 0).length;
  const allFilled = filledCount === SIGNAL_NODES.length;
  const activeNode =
    SIGNAL_NODES.find((n) => n.key === focusedField) ??
    (allFilled ? SIGNAL_NODES[1] : SIGNAL_NODES[0]);

  const activeHex = allFilled && !focusedField ? '#2dd4bf' : activeNode.hex;

  const isErrorToast =
    toastMessage.toLowerCase().includes('fail') ||
    toastMessage.toLowerCase().includes('please');

  const inputBase =
    'w-full rounded-xl border px-4 py-3.5 text-[15px] text-white placeholder:text-slate-400/80 transition-all duration-200 focus:outline-none';

  const getFieldStyle = (key: FieldKey) => {
    const node = SIGNAL_NODES.find((n) => n.key === key) ?? SIGNAL_NODES[0];
    const isFocused = focusedField === key;
    const isFilled = form[key].trim().length > 0;
    if (isFocused) {
      return {
        borderColor: node.hex,
        backgroundColor: `${node.hex}18`,
        boxShadow: `0 0 0 1px ${node.hex}66, 0 0 24px ${node.hex}42`,
      };
    }
    if (isFilled) {
      return {
        borderColor: `${node.hex}a8`,
        backgroundColor: `${node.hex}12`,
        boxShadow: `0 0 16px ${node.hex}28`,
      };
    }
    return {
      borderColor: `${node.hex}33`,
      backgroundColor: 'rgba(11, 19, 43, 0.88)',
    };
  };

  return (
    <section
      id="contact"
      ref={revealRef}
      className="relative flex min-h-[calc(100svh-5.25rem)] flex-col justify-center overflow-x-clip overflow-y-hidden bg-[#090e1d] py-12 sm:py-14 lg:py-12 text-white"
    >
      {/* Atmospheric multi-spectrum studio washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/5 h-72 w-72 rounded-full bg-[#2563eb]/14 blur-[95px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 right-1/5 h-72 w-72 rounded-full bg-[#14b8a6]/12 blur-[95px]"
      />

      <div key={animKey} className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className={`mb-5 lg:mb-6 ${
            revealed ? 'anim-pop-heading' : 'anim-pending'
          }`}
        >
          <h2
            className="font-display font-bold tracking-[-0.03em] text-white"
            style={{
              fontSize: 'clamp(1.85rem, 3.1vw, 2.55rem)',
              textWrap: 'balance',
            }}
          >
            {CONTACT_CONTENT.headingStart}
            <span className="bg-gradient-to-r from-[#38bdf8] via-[#c084fc] to-[#2dd4bf] bg-clip-text text-transparent">
              {CONTACT_CONTENT.headingAccent}
            </span>
          </h2>
        </div>

        {/* Standalone Interactive Harmonic Signal Observatory */}
        <div className="relative grid grid-cols-1 items-center gap-6 overflow-hidden rounded-2xl sm:rounded-3xl border border-white/12 bg-[#050916]/90 p-4 sm:p-7 lg:grid-cols-12 lg:gap-8 lg:p-8 shadow-[0_30px_90px_rgba(0,0,0,0.6)]">
          {/* Top dynamic luminous spectrum rim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-[#38bdf8] via-[#c084fc] to-[#2dd4bf] opacity-80"
          />

          {/* Precision corner registration brackets */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-4 h-6 w-6 text-[#38bdf8]/45"
            viewBox="0 0 24 24"
          >
            <path d="M1,20 L1,1 L20,1" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute right-4 bottom-4 h-6 w-6 text-[#2dd4bf]/45"
            viewBox="0 0 24 24"
          >
            <path d="M4,23 L23,23 L23,4" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>

          {/* Left Interactive 5-Node Signal Dish */}
          <div
            className={`flex flex-col items-center justify-center lg:col-span-5 ${
              revealed ? 'anim-pop-dish' : 'anim-pending'
            }`}
            style={{ animationDelay: '90ms' }}
          >
            <div className="relative aspect-square w-full max-w-[260px] sm:max-w-[340px] lg:max-w-[380px]">
              {/* Dynamic ambient core glow reacting to focused/completed fields */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[22%] rounded-full blur-[65px] transition-colors duration-500"
                style={{ backgroundColor: `${activeHex}35` }}
              />

              <svg
                viewBox="0 0 380 380"
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="dish-outer-spectrum" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.72" />
                    <stop offset="28%" stopColor="#2dd4bf" stopOpacity="0.65" />
                    <stop offset="56%" stopColor="#a78bfa" stopOpacity="0.68" />
                    <stop offset="80%" stopColor="#f472b6" stopOpacity="0.68" />
                    <stop offset="100%" stopColor="#fb923c" stopOpacity="0.72" />
                  </linearGradient>
                  <linearGradient id="dish-inner-spectrum" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.58" />
                    <stop offset="50%" stopColor="#a78bfa" stopOpacity="0.54" />
                    <stop offset="100%" stopColor="#fb923c" stopOpacity="0.58" />
                  </linearGradient>
                  {SIGNAL_NODES.map((node, i) => {
                    const next = SIGNAL_NODES[(i + 1) % SIGNAL_NODES.length];
                    const p1 = nodePos(node.angleDeg);
                    const p2 = nodePos(next.angleDeg);
                    return (
                      <linearGradient
                        key={`edge-grad-${node.key}`}
                        id={`dish-edge-${node.key}`}
                        gradientUnits="userSpaceOnUse"
                        x1={p1.x}
                        y1={p1.y}
                        x2={p2.x}
                        y2={p2.y}
                      >
                        <stop offset="0%" stopColor={node.hex} />
                        <stop offset="100%" stopColor={next.hex} />
                      </linearGradient>
                    );
                  })}
                  <filter id="dish-beam-glow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="2.4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Slow rotating multi-spectrum outer calibration compass */}
                <g className="animate-astrolabe-slow" style={{ transformOrigin: `${DISH_CENTER}px ${DISH_CENTER}px` }}>
                  <circle
                    cx={DISH_CENTER}
                    cy={DISH_CENTER}
                    r={174}
                    fill="none"
                    stroke="url(#dish-outer-spectrum)"
                    strokeWidth="1.5"
                    strokeDasharray="3 8"
                  />
                </g>

                {/* Primary pentagon orbit ring */}
                <circle
                  cx={DISH_CENTER}
                  cy={DISH_CENTER}
                  r={DISH_RADIUS}
                  fill="none"
                  stroke={filledCount > 0 || focusedField ? activeHex : 'url(#dish-outer-spectrum)'}
                  strokeOpacity={filledCount > 0 || focusedField ? '0.62' : '0.45'}
                  strokeWidth="1.5"
                  className="transition-colors duration-300"
                />

                {/* Inscribed pentagon perimeter — each edge tinted by its endpoint field colors */}
                {SIGNAL_NODES.map((node, i) => {
                  const next = SIGNAL_NODES[(i + 1) % SIGNAL_NODES.length];
                  const p1 = nodePos(node.angleDeg);
                  const p2 = nodePos(next.angleDeg);
                  const edgeLit =
                    focusedField === node.key ||
                    focusedField === next.key ||
                    form[node.key].trim().length > 0 ||
                    form[next.key].trim().length > 0;
                  return (
                    <line
                      key={`edge-${node.key}`}
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke={`url(#dish-edge-${node.key})`}
                      strokeOpacity={edgeLit ? 0.92 : 0.42}
                      strokeWidth={edgeLit ? '1.8' : '1.15'}
                      filter={edgeLit ? 'url(#dish-beam-glow)' : undefined}
                      className="transition-all duration-300"
                    />
                  );
                })}

                {/* Inner harmonic ring */}
                <circle
                  cx={DISH_CENTER}
                  cy={DISH_CENTER}
                  r={74}
                  fill="none"
                  stroke="url(#dish-inner-spectrum)"
                  strokeWidth="1.3"
                  strokeDasharray="4 6"
                />

                {/* Live vector tether beams connecting dish core to each field node */}
                {SIGNAL_NODES.map((node) => {
                  const p = nodePos(node.angleDeg);
                  const isFocused = focusedField === node.key;
                  const isFilled = form[node.key].trim().length > 0;
                  const lit = isFocused || isFilled;
                  return (
                    <line
                      key={`beam-${node.key}`}
                      x1={DISH_CENTER}
                      y1={DISH_CENTER}
                      x2={p.x}
                      y2={p.y}
                      stroke={node.hex}
                      strokeOpacity={isFocused ? 1 : isFilled ? 0.88 : 0.34}
                      strokeWidth={isFocused ? '2.6' : isFilled ? '2' : '1.1'}
                      filter={lit ? 'url(#dish-beam-glow)' : undefined}
                      className="transition-all duration-300"
                    />
                  );
                })}
              </svg>

              {/* Center Transmission Core */}
              <div
                className="absolute left-1/2 top-1/2 z-10 flex h-[86px] w-[86px] sm:h-[112px] sm:w-[112px] lg:h-[124px] lg:w-[124px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border text-center backdrop-blur-md transition-all duration-300"
                style={{
                  borderColor: `${activeHex}95`,
                  backgroundColor: '#0a1228f2',
                  boxShadow: `0 0 46px ${activeHex}38, 0 0 50px rgba(0,0,0,0.65)`,
                }}
              >
                <div
                  aria-hidden="true"
                  className="animate-astrolabe-reverse pointer-events-none absolute -inset-1.5 sm:-inset-2 rounded-full border border-dashed opacity-75 transition-colors duration-300"
                  style={{ borderColor: activeHex }}
                />
                <span
                  className="transition-all duration-300"
                  style={{ color: activeHex }}
                >
                  {allFilled ? (
                    <Check className="h-5 w-5 sm:h-7 sm:w-7 stroke-[2.2]" aria-hidden="true" />
                  ) : (
                    <Send className="h-4.5 w-4.5 sm:h-6 sm:w-6" aria-hidden="true" />
                  )}
                </span>
                <span
                  className="mt-1 sm:mt-1.5 font-mono text-[11px] sm:text-xs font-semibold tabular-nums transition-colors duration-300"
                  style={{ color: activeHex }}
                >
                  {filledCount}/{SIGNAL_NODES.length}
                </span>
              </div>

              {/* 5 Interactive Orbital Field Nodes (clicking focuses the matching input) */}
              {SIGNAL_NODES.map((node) => {
                const p = nodePos(node.angleDeg);
                const Icon = node.Icon;
                const isFocused = focusedField === node.key;
                const isFilled = form[node.key].trim().length > 0;

                return (
                  <button
                    key={node.key}
                    type="button"
                    onClick={() => focusInput(node.key)}
                    title={node.label}
                    aria-label={node.label}
                    className={`absolute z-20 flex h-9 w-9 sm:h-11 sm:w-11 lg:h-12 lg:w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
                      isFocused
                        ? 'scale-115 sm:scale-120'
                        : isFilled
                          ? 'scale-105'
                          : 'hover:scale-110'
                    }`}
                    style={{
                      left: `${(p.x / 380) * 100}%`,
                      top: `${(p.y / 380) * 100}%`,
                      color: node.hex,
                      borderColor: isFocused
                        ? node.hex
                        : isFilled
                          ? `${node.hex}cc`
                          : `${node.hex}66`,
                      backgroundColor: isFocused
                        ? `${node.hex}2b`
                        : isFilled
                          ? `${node.hex}1c`
                          : `${node.hex}0e`,
                      boxShadow: isFocused
                        ? `0 0 28px ${node.hex}99, inset 0 0 12px ${node.hex}44`
                        : isFilled
                          ? `0 0 20px ${node.hex}66, inset 0 0 8px ${node.hex}2a`
                          : `0 0 10px ${node.hex}22, 0 6px 18px rgba(0,0,0,0.45)`,
                    }}
                  >
                    <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px] lg:h-5 lg:w-5" aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            {/* Clean 5-Segment Signal Alignment Ribbon */}
            <div className="mt-4 flex w-full max-w-[260px] items-center gap-2" aria-hidden="true">
              {SIGNAL_NODES.map((node) => {
                const isFilled = form[node.key].trim().length > 0;
                const isFocused = focusedField === node.key;
                return (
                  <span
                    key={`seg-${node.key}`}
                    className="h-1 flex-1 rounded-full transition-all duration-300"
                    style={{
                      backgroundColor: isFilled || isFocused ? node.hex : 'rgba(148,163,184,0.18)',
                      opacity: isFocused ? 1 : isFilled ? 0.85 : 0.6,
                      boxShadow: isFocused ? `0 0 10px ${node.hex}` : 'none',
                    }}
                  />
                );
              })}
            </div>
          </div>

          {/* Right Sculpted Architectural Transmission Form */}
          <form
            onSubmit={handleSubmit}
            className={`relative space-y-5 lg:col-span-7 ${
              revealed ? 'anim-pop-right' : 'anim-pending'
            }`}
            style={{ animationDelay: '170ms' }}
            noValidate
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="relative">
                <input
                  ref={(el) => {
                    inputRefs.current.name = el;
                  }}
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  placeholder={CONTACT_CONTENT.placeholders.name}
                  aria-label={CONTACT_CONTENT.placeholders.name}
                  required
                  className={inputBase}
                  style={getFieldStyle('name')}
                />
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-3 bottom-0 h-[1.5px] origin-center bg-gradient-to-r from-transparent via-[#38bdf8] to-transparent transition-transform duration-200 ${
                    focusedField === 'name' || form.name.trim().length > 0 ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </div>

              <div className="relative">
                <input
                  ref={(el) => {
                    inputRefs.current.email = el;
                  }}
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  placeholder={CONTACT_CONTENT.placeholders.email}
                  aria-label={CONTACT_CONTENT.placeholders.email}
                  required
                  className={inputBase}
                  style={getFieldStyle('email')}
                />
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-3 bottom-0 h-[1.5px] origin-center bg-gradient-to-r from-transparent via-[#2dd4bf] to-transparent transition-transform duration-200 ${
                    focusedField === 'email' || form.email.trim().length > 0 ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="relative">
                <input
                  ref={(el) => {
                    inputRefs.current.number = el;
                  }}
                  type="tel"
                  name="number"
                  value={form.number}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('number')}
                  onBlur={() => setFocusedField(null)}
                  maxLength={16}
                  placeholder={CONTACT_CONTENT.placeholders.number}
                  aria-label={CONTACT_CONTENT.placeholders.number}
                  required
                  className={`${inputBase} tabular-nums`}
                  style={getFieldStyle('number')}
                />
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-3 bottom-0 h-[1.5px] origin-center bg-gradient-to-r from-transparent via-[#a78bfa] to-transparent transition-transform duration-200 ${
                    focusedField === 'number' || form.number.trim().length > 0 ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </div>

              <div className="relative">
                <input
                  ref={(el) => {
                    inputRefs.current.subject = el;
                  }}
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('subject')}
                  onBlur={() => setFocusedField(null)}
                  placeholder={CONTACT_CONTENT.placeholders.subject}
                  aria-label={CONTACT_CONTENT.placeholders.subject}
                  required
                  className={inputBase}
                  style={getFieldStyle('subject')}
                />
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-3 bottom-0 h-[1.5px] origin-center bg-gradient-to-r from-transparent via-[#f472b6] to-transparent transition-transform duration-200 ${
                    focusedField === 'subject' || form.subject.trim().length > 0 ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </div>
            </div>

            <div className="relative">
              <textarea
                ref={(el) => {
                  inputRefs.current.message = el;
                }}
                name="message"
                value={form.message}
                onChange={handleChange}
                onFocus={() => setFocusedField('message')}
                onBlur={() => setFocusedField(null)}
                rows={6}
                placeholder={CONTACT_CONTENT.placeholders.message}
                aria-label={CONTACT_CONTENT.placeholders.message}
                required
                className={`${inputBase} resize-none`}
                style={getFieldStyle('message')}
              />
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-3 bottom-1.5 h-[1.5px] origin-center bg-gradient-to-r from-transparent via-[#fb923c] to-transparent transition-transform duration-200 ${
                  focusedField === 'message' || form.message.trim().length > 0 ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </div>

            <div className="flex justify-stretch pt-2 sm:justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="btn-sheen inline-flex min-h-[50px] w-full sm:w-auto sm:min-w-[200px] items-center justify-center gap-2.5 rounded-2xl border border-[#38bdf8]/45 bg-gradient-to-r from-[#2563eb] via-[#6366f1] to-[#14b8a6] px-8 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_14px_34px_rgba(37,99,235,0.36)] transition-all duration-200 hover:shadow-[0_16px_42px_rgba(20,184,166,0.46)] hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050916]"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {submitting ? CONTACT_CONTENT.submittingLabel : CONTACT_CONTENT.submitLabel}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>

      {toastVisible && (
        <div
          key={toastKey}
          role="alertdialog"
          aria-modal="true"
          aria-live="assertive"
          aria-label={toastMessage}
          className="anim-popup-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-[#040712]/72 px-4 backdrop-blur-md"
          onClick={() => setToastVisible(false)}
          style={{ perspective: '1000px' }}
        >
          {/* Outer gradient chamfer bezel */}
          <div
            onClick={(e) => e.stopPropagation()}
            onMouseEnter={() => setToastPaused(true)}
            onMouseLeave={() => setToastPaused(false)}
            className="anim-popup-portal portal-chamfer relative w-full max-w-[390px] p-[1.5px] drop-shadow-[0_36px_90px_rgba(0,0,0,0.85)]"
            style={{
              background: isErrorToast
                ? 'linear-gradient(140deg, #fb7185, #fb923c 50%, #f472b6)'
                : 'linear-gradient(140deg, #38bdf8, #a78bfa 48%, #2dd4bf)',
            }}
          >
            {/* Inner obsidian chamber */}
            <div className="portal-chamfer relative overflow-hidden bg-gradient-to-b from-[#0b132b] via-[#070d20] to-[#050814] px-6 sm:px-8 pt-9 pb-8 text-center">
              {/* Atmospheric core glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-14 h-44 w-44 -translate-x-1/2 rounded-full blur-[60px]"
                style={{
                  backgroundColor: isErrorToast
                    ? 'rgba(251,113,133,0.34)'
                    : 'rgba(45,212,191,0.32)',
                }}
              />

              {/* Subtle architectural corner reticle hairlines */}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="pointer-events-none absolute left-5 top-5 h-5 w-5 opacity-55"
                style={{ color: isErrorToast ? '#fb7185' : '#38bdf8' }}
              >
                <path d="M1,18 L1,1 L18,1" fill="none" stroke="currentColor" strokeWidth="1.2" />
              </svg>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="pointer-events-none absolute right-5 bottom-5 h-5 w-5 opacity-55"
                style={{ color: isErrorToast ? '#fb923c' : '#2dd4bf' }}
              >
                <path d="M6,23 L23,23 L23,6" fill="none" stroke="currentColor" strokeWidth="1.2" />
              </svg>

              {/* Corner dismiss button */}
              <button
                type="button"
                onClick={() => setToastVisible(false)}
                aria-label="Close popup"
                className="absolute right-5 top-5 z-20 flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-slate-300 transition-all duration-150 hover:border-white/35 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              {/* Holographic Orbital Signal Medallion with Radar Ripples + Live Countdown Arc */}
              <div className="relative mx-auto flex h-32 w-32 items-center justify-center">
                {/* Expanding concentric pulse ripples */}
                <span
                  aria-hidden="true"
                  className="anim-signal-ripple pointer-events-none absolute inset-4 rounded-full border"
                  style={{
                    borderColor: isErrorToast
                      ? 'rgba(251,113,133,0.65)'
                      : 'rgba(56,189,248,0.65)',
                  }}
                />
                <span
                  aria-hidden="true"
                  className="anim-signal-ripple-delayed pointer-events-none absolute inset-4 rounded-full border"
                  style={{
                    borderColor: isErrorToast
                      ? 'rgba(251,146,60,0.55)'
                      : 'rgba(45,212,191,0.55)',
                  }}
                />

                {/* Rotating astrolabe tick dial + SVG live auto-close countdown ring */}
                <svg
                  viewBox="0 0 128 128"
                  className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="popup-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor={isErrorToast ? '#fb7185' : '#38bdf8'} />
                      <stop offset="50%" stopColor={isErrorToast ? '#f472b6' : '#a78bfa'} />
                      <stop offset="100%" stopColor={isErrorToast ? '#fb923c' : '#2dd4bf'} />
                    </linearGradient>
                  </defs>

                  {/* Counter-rotating faint inner dashed orbit */}
                  <g className="animate-astrolabe-reverse" style={{ transformOrigin: '64px 64px' }}>
                    <circle
                      cx="64"
                      cy="64"
                      r="44"
                      fill="none"
                      stroke={isErrorToast ? 'rgba(251,146,60,0.45)' : 'rgba(167,139,250,0.45)'}
                      strokeWidth="1"
                      strokeDasharray="3 5"
                    />
                  </g>

                  {/* Outer slow-rotating calibration ticks */}
                  <g className="animate-astrolabe" style={{ transformOrigin: '64px 64px' }}>
                    {Array.from({ length: 12 }).map((_, idx) => {
                      const angle = (idx * 30 * Math.PI) / 180;
                      return (
                        <line
                          key={idx}
                          x1={64 + Math.cos(angle) * 58}
                          y1={64 + Math.sin(angle) * 58}
                          x2={64 + Math.cos(angle) * 63}
                          y2={64 + Math.sin(angle) * 63}
                          stroke={
                            idx % 3 === 0
                              ? isErrorToast
                                ? '#fb7185'
                                : '#38bdf8'
                              : 'rgba(148,163,184,0.35)'
                          }
                          strokeWidth={idx % 3 === 0 ? '1.6' : '0.9'}
                        />
                      );
                    })}
                  </g>

                  {/* Track ring */}
                  <circle
                    cx="64"
                    cy="64"
                    r="54"
                    fill="none"
                    stroke="rgba(148,163,184,0.16)"
                    strokeWidth="2.5"
                  />

                  {/* Live countdown drain arc (pauses on hover) */}
                  <circle
                    cx="64"
                    cy="64"
                    r="54"
                    fill="none"
                    stroke="url(#popup-ring-grad)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="339.292"
                    transform="rotate(-90 64 64)"
                    className="anim-portal-countdown"
                    style={{
                      animationPlayState: toastPaused ? 'paused' : 'running',
                    }}
                  />
                </svg>

                {/* Faceted rotated diamond jewel centerpiece */}
                <div
                  className="relative z-10 flex h-16 w-16 rotate-45 items-center justify-center rounded-2xl p-[1.5px] shadow-[0_0_32px_rgba(0,0,0,0.6)]"
                  style={{
                    background: isErrorToast
                      ? 'linear-gradient(135deg, #fb7185, #fb923c)'
                      : 'linear-gradient(135deg, #38bdf8, #2dd4bf)',
                    boxShadow: isErrorToast
                      ? '0 0 34px rgba(251,113,133,0.45)'
                      : '0 0 34px rgba(45,212,191,0.45)',
                  }}
                >
                  <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-[#081026]">
                    {isErrorToast ? (
                      <AlertTriangle
                        className="h-7 w-7 -rotate-45 text-[#fb7185]"
                        aria-hidden="true"
                      />
                    ) : (
                      <Check
                        className="h-8 w-8 -rotate-45 stroke-[2.6] text-[#2dd4bf]"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </div>
              </div>

              {/* Exact verbatim message */}
              <p className="relative z-10 mt-6 font-display text-lg sm:text-xl font-bold leading-snug tracking-[-0.02em] text-white">
                {toastMessage}
              </p>

              {/* Harmonic filament accent */}
              <div
                aria-hidden="true"
                className="mx-auto mt-5 h-[1px] w-24"
                style={{
                  background: isErrorToast
                    ? 'linear-gradient(90deg, transparent, #fb7185, transparent)'
                    : 'linear-gradient(90deg, transparent, #2dd4bf, transparent)',
                }}
              />

              {/* Sculpted chamfered gradient-border OK button */}
              <div className="relative z-10 mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={() => setToastVisible(false)}
                  className="chamfer-tile group inline-flex p-[1.5px] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                  style={{
                    background: isErrorToast
                      ? 'linear-gradient(120deg, #fb7185, #fb923c)'
                      : 'linear-gradient(120deg, #38bdf8, #a78bfa, #2dd4bf)',
                  }}
                >
                  <span
                    className="chamfer-tile btn-sheen inline-flex min-w-[132px] items-center justify-center px-8 py-2.5 text-sm font-bold tracking-[0.06em] text-white transition-colors duration-200"
                    style={{
                      background: isErrorToast
                        ? 'linear-gradient(135deg, #2d0e1a, #24130b)'
                        : 'linear-gradient(135deg, #0d1d42, #102a3b)',
                    }}
                  >
                    OK
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
