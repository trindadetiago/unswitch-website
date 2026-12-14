import { useId, type ReactNode } from "react";

export function Mark({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg className={`brand-mark ${className}`} viewBox="0 0 100 60" aria-hidden="true">
      <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="60">
        <rect width="100" height="60" rx="30" fill="white" />
        <path className="mark-u" d="M17.5 17v14a10.5 10.5 0 0 0 21 0V17" stroke="black" fill="none" strokeWidth="9" />
        <circle className="mark-knob" cx="70" cy="30" r="20" fill="black" />
      </mask>
      <rect width="100" height="60" fill="currentColor" mask={`url(#${id})`} />
    </svg>
  );
}

export function Wordmark() {
  return <span className="wordmark"><Mark /><span>unswitch</span></span>;
}

const paths: Record<string, ReactNode> = {
  lock: <><rect x="4.5" y="10" width="15" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></>,
  shield: <path d="M12 2.5 20 6v6c0 4.5-4 8-8 9.5C8 20 4 16.5 4 12V6zM9 12l2 2 4-4"/>,
  edit: <path d="m15 5 4 4M4 20l4.8-1 11-11a2.83 2.83 0 0 0-4-4l-11 11zM13 20h7"/>,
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
