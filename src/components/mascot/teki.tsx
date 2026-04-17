import { cn } from '@/lib/utils';

export type TekiMood = 'idle' | 'happy' | 'sad' | 'thinking' | 'celebrating';

export interface TekiProps {
  mood?: TekiMood;
  size?: number;
  className?: string;
}

/*
 * Teki — Techlingo mascot.
 *
 * A small teal robot with a screen face. Body is a rounded rectangle,
 * face is a dark screen showing different expressions per mood.
 * Antenna on top with a glowing orb. Tiny arms on the sides.
 *
 * Design principles (ref: Duolingo shape language):
 * - All rounded corners, no sharp edges
 * - Exaggerated eyes for expressiveness
 * - Minimal shapes, maximum personality
 * - Scalable from 32px to 200px+
 */

function Eyes({ mood }: { mood: TekiMood }) {
  switch (mood) {
    case 'happy':
      return (
        <>
          {/* Happy squint arcs */}
          <path d="M38 58 Q42 52 46 58" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M54 58 Q58 52 62 58" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" />
        </>
      );
    case 'sad':
      return (
        <>
          {/* Wide worried eyes */}
          <circle cx="42" cy="56" r="6" fill="#fff" />
          <circle cx="58" cy="56" r="6" fill="#fff" />
          <circle cx="42" cy="57" r="3" fill="#1A2333" />
          <circle cx="58" cy="57" r="3" fill="#1A2333" />
          {/* Worried brows */}
          <path d="M37 48 L45 50" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
          <path d="M63 48 L55 50" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        </>
      );
    case 'thinking':
      return (
        <>
          {/* One eye bigger (curious) */}
          <circle cx="42" cy="56" r="5" fill="#fff" />
          <circle cx="42" cy="56" r="2.5" fill="#1A2333" />
          <circle cx="58" cy="55" r="6.5" fill="#fff" />
          <circle cx="59" cy="55" r="3" fill="#1A2333" />
          {/* Twinkle */}
          <circle cx="56" cy="52" r="1.5" fill="#fff" opacity="0.8" />
        </>
      );
    case 'celebrating':
      return (
        <>
          {/* Big star eyes */}
          <polygon points="42,51 43.5,55 48,55 44.5,58 45.5,62 42,59.5 38.5,62 39.5,58 36,55 40.5,55" fill="#FFC940" />
          <polygon points="58,51 59.5,55 64,55 60.5,58 61.5,62 58,59.5 54.5,62 55.5,58 52,55 56.5,55" fill="#FFC940" />
        </>
      );
    case 'idle':
    default:
      return (
        <>
          {/* Default round eyes with twinkle */}
          <circle cx="42" cy="56" r="5" fill="#fff" />
          <circle cx="58" cy="56" r="5" fill="#fff" />
          <circle cx="42" cy="56" r="2.5" fill="#1A2333" />
          <circle cx="58" cy="56" r="2.5" fill="#1A2333" />
          {/* Twinkles */}
          <circle cx="40" cy="54" r="1.5" fill="#fff" opacity="0.9" />
          <circle cx="56" cy="54" r="1.5" fill="#fff" opacity="0.9" />
        </>
      );
  }
}

function Mouth({ mood }: { mood: TekiMood }) {
  switch (mood) {
    case 'happy':
      return <path d="M43 66 Q50 74 57 66" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" fill="none" />;
    case 'sad':
      return <path d="M43 70 Q50 64 57 70" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" fill="none" />;
    case 'thinking':
      return <circle cx="54" cy="68" r="3" fill="none" stroke="#fff" strokeWidth="2" />;
    case 'celebrating':
      return (
        <path d="M40 65 Q50 77 60 65" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" fill="rgba(255,255,255,0.15)" />
      );
    case 'idle':
    default:
      return <path d="M45 67 Q50 71 55 67" stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none" />;
  }
}

function Arms({ mood }: { mood: TekiMood }) {
  if (mood === 'celebrating') {
    return (
      <>
        {/* Arms raised up */}
        <path d="M25 50 Q18 35 22 28" stroke="var(--primary-hover)" strokeWidth="6" strokeLinecap="round" fill="none" />
        <circle cx="22" cy="26" r="4" fill="var(--primary)" />
        <path d="M75 50 Q82 35 78 28" stroke="var(--primary-hover)" strokeWidth="6" strokeLinecap="round" fill="none" />
        <circle cx="78" cy="26" r="4" fill="var(--primary)" />
      </>
    );
  }
  if (mood === 'thinking') {
    return (
      <>
        {/* One arm on chin */}
        <path d="M25 60 Q18 58 16 52" stroke="var(--primary-hover)" strokeWidth="6" strokeLinecap="round" fill="none" />
        <circle cx="16" cy="50" r="4" fill="var(--primary)" />
        <path d="M75 60 Q82 62 80 72" stroke="var(--primary-hover)" strokeWidth="6" strokeLinecap="round" fill="none" />
        <circle cx="80" cy="74" r="4" fill="var(--primary)" />
      </>
    );
  }
  // Default: arms at sides
  return (
    <>
      <path d="M25 55 Q18 58 16 66" stroke="var(--primary-hover)" strokeWidth="6" strokeLinecap="round" fill="none" />
      <circle cx="16" cy="68" r="4" fill="var(--primary)" />
      <path d="M75 55 Q82 58 84 66" stroke="var(--primary-hover)" strokeWidth="6" strokeLinecap="round" fill="none" />
      <circle cx="84" cy="68" r="4" fill="var(--primary)" />
    </>
  );
}

const antennaGlowColor: Record<TekiMood, string> = {
  idle: 'var(--primary)',
  happy: 'var(--success)',
  sad: 'var(--danger)',
  thinking: 'var(--warning)',
  celebrating: 'var(--xp)',
};

export function Teki({ mood = 'idle', size = 100, className }: TekiProps) {
  const glowColor = antennaGlowColor[mood];

  return (
    <svg
      viewBox="0 0 100 105"
      width={size}
      height={size * 1.05}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('teki-mascot', className)}
      role="img"
      aria-label={`Teki mascot — ${mood}`}
    >
      {/* Antenna */}
      <line x1="50" y1="20" x2="50" y2="8" stroke="var(--primary-hover)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="50" cy="6" r="5" fill={glowColor}>
        <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" repeatCount="indefinite" />
      </circle>
      {/* Antenna glow */}
      <circle cx="50" cy="6" r="9" fill={glowColor} opacity="0.15">
        <animate attributeName="r" values="8;11;8" dur="2s" repeatCount="indefinite" />
      </circle>

      {/* Body — main rounded rectangle */}
      <rect x="26" y="20" width="48" height="60" rx="16" fill="var(--primary)" />
      {/* Body highlight */}
      <rect x="30" y="22" width="18" height="8" rx="4" fill="white" opacity="0.15" />

      {/* Screen face — dark rounded rect */}
      <rect x="32" y="38" width="36" height="36" rx="10" fill="#1A2333" />

      {/* Expressions */}
      <Eyes mood={mood} />
      <Mouth mood={mood} />

      {/* Arms */}
      <Arms mood={mood} />

      {/* Feet */}
      <rect x="34" y="78" width="12" height="8" rx="4" fill="var(--primary-hover)" />
      <rect x="54" y="78" width="12" height="8" rx="4" fill="var(--primary-hover)" />

      {/* Celebrating extras: sparkles */}
      {mood === 'celebrating' && (
        <>
          <circle cx="15" cy="15" r="2" fill="var(--xp)">
            <animate attributeName="opacity" values="0;1;0" dur="0.8s" repeatCount="indefinite" />
          </circle>
          <circle cx="85" cy="20" r="1.5" fill="var(--warning)">
            <animate attributeName="opacity" values="0;1;0" dur="1s" begin="0.3s" repeatCount="indefinite" />
          </circle>
          <circle cx="12" cy="40" r="1.5" fill="var(--success)">
            <animate attributeName="opacity" values="0;1;0" dur="0.9s" begin="0.5s" repeatCount="indefinite" />
          </circle>
          <circle cx="90" cy="50" r="2" fill="var(--danger)">
            <animate attributeName="opacity" values="0;1;0" dur="1.1s" begin="0.2s" repeatCount="indefinite" />
          </circle>
        </>
      )}
    </svg>
  );
}
