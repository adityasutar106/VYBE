import { Link } from 'react-router-dom';
import { VybeSoundwave } from './VybeSoundwave';

export function BrandLogo({
  to = '/',
  size = 'md',
  showTagline = false,
  showWave = false,
}) {
  const sizes = {
    sm: { box: 'w-7 h-7', text: 'text-lg' },
    md: { box: 'w-8 h-8', text: 'text-xl' },
    lg: { box: 'w-10 h-10', text: 'text-2xl' },
  };
  const s = sizes[size] || sizes.md;

  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson rounded-lg"
    >
      <div
        className={`${s.box} rounded-lg bg-crimson text-white flex items-center justify-center transition-transform duration-300 group-hover:scale-105`}
      >
        <svg viewBox="0 0 24 24" className="w-4/6 h-4/6" fill="none" stroke="currentColor" strokeWidth="2.4">
          <path d="M4 6l8 13L20 6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="6" r="1.75" fill="currentColor" stroke="none" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className={`font-display font-bold tracking-tight text-white inline-flex items-center gap-2 ${s.text}`}>
          <span>
            VYBE<span className="text-crimson-bright">.</span>
          </span>
          {showWave && <VybeSoundwave size="sm" />}
        </span>
        {showTagline && (
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-ink-secondary mt-0.5">
            Discover · Experience
          </span>
        )}
      </div>
    </Link>
  );
}
