import React from 'react';
import {SOCIAL_LINKS, type SocialPlatformId} from '../data/gsdContent';

function SocialBrandIcon({id, className}: {id: SocialPlatformId; className?: string}) {
  switch (id) {
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06C2 17.08 5.66 21.24 10.44 22V14.97H7.9V12.06H10.44V9.85C10.44 7.33 11.93 5.94 14.22 5.94C15.31 5.94 16.45 6.14 16.45 6.14V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.97H13.56V22C18.34 21.24 22 17.08 22 12.06Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M7.8 2H16.2C19.4 2 22 4.6 22 7.8V16.2A5.8 5.8 0 0 1 16.2 22H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2M7.6 4A3.6 3.6 0 0 0 4 7.6V16.4C4 18.39 5.61 20 7.6 20H16.4A3.6 3.6 0 0 0 20 16.4V7.6C20 5.61 18.39 4 16.4 4H7.6M17.25 5.5A1.25 1.25 0 0 1 18.5 6.75A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75A1.25 1.25 0 0 1 17.25 5.5M12 7A5 5 0 0 1 17 12A5 5 0 0 1 12 17A5 5 0 0 1 7 12A5 5 0 0 1 12 7M12 9A3 3 0 0 0 9 12A3 3 0 0 0 12 15A3 3 0 0 0 15 12A3 3 0 0 0 12 9Z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3H12.45V15.4A2.59 2.59 0 0 1 9.86 17.99A2.6 2.6 0 0 1 7.27 15.4A2.6 2.6 0 0 1 9.86 12.81C10.14 12.81 10.4 12.86 10.65 12.94V9.79C10.39 9.75 10.13 9.73 9.86 9.73A5.68 5.68 0 0 0 4.18 15.4A5.68 5.68 0 0 0 9.86 21.08A5.68 5.68 0 0 0 15.54 15.4V9.01A7.35 7.35 0 0 0 19.82 10.39V7.31A4.28 4.28 0 0 1 16.6 5.82Z" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );
  }
}

export function SocialLinks({
  variant = 'dark',
  showLabels = false,
}: {
  variant?: 'dark' | 'light';
  showLabels?: boolean;
}) {
  if (showLabels) {
    return (
      <div className="flex flex-wrap gap-2">
        {SOCIAL_LINKS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${item.label} (${item.handle})`}
            title={`${item.label} — ${item.handle}`}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-[#040B29] transition-colors duration-150 hover:border-[#0B34D6] hover:bg-[#0B34D6] hover:text-white"
          >
            <SocialBrandIcon id={item.id} className="h-4 w-4 shrink-0" />
            <span>{item.label}</span>
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {SOCIAL_LINKS.map((item) => (
        <a
          key={item.id}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${item.label} (${item.handle})`}
          title={`${item.label} — ${item.handle}`}
          className={
            variant === 'dark'
              ? 'inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-white/5 text-slate-300 transition-colors duration-150 hover:border-[#BDE5F6]/50 hover:bg-[#0B34D6] hover:text-white'
              : 'inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 transition-colors duration-150 hover:border-[#0B34D6] hover:bg-[#0B34D6] hover:text-white'
          }
        >
          <SocialBrandIcon id={item.id} className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}
