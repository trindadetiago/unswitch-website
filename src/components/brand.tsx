import type { ReactNode } from "react";

export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg className={`brand-mark ${className}`} viewBox="56 51 144 154" aria-hidden="true">
      <path fill="currentColor" fillRule="evenodd" d="M82.5 55h23v34h45V55h22v34h23v44.5a67.75 67.75 0 0 1-135.5 0V89h22.5zM150.5 89v44.5a22.5 22.5 0 0 1-45 0H83a44.75 44.75 0 0 0 89.5 0V89z" />
    </svg>
  );
}

export function Wordmark() {
  return <span className="wordmark"><Mark /><span>unswitch</span></span>;
}

const paths: Record<string, ReactNode> = {
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></>,
  calendar: <><rect x="4" y="5" width="16" height="16" rx="2" /><path d="M8 3v4m8-4v4M4 10h16m-12 4h3m-3 3h7" /></>,
  document: <path d="M5 3h10l4 4v14H5Zm10 0v5h4M8 12h8m-8 4h6" />,
  folder: <path d="M3 7V5h6l2 3h10v12H3Z" />,
  check: <path d="m5 12 4 4L19 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  review: <path d="M8 3H4v18h4m8-18h4v18h-4m-8-9 3 3 5-6" />,
  memory: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6m-6 4h6m-6 4h3" /></>,
  voice: <><rect x="9" y="3" width="6" height="12" rx="3" /><path d="M6 10v2a6 6 0 0 0 12 0v-2m-6 8v3m-4 0h8" /></>,
  send: <path d="m3 11 18-8-8 18-2-8-8-2Zm8 2L21 3" />,
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></>,
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
