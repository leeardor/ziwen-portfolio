// A link that opens in a new tab, with the usual mark so it reads as clickable.
export default function OutLink({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="rise-host">
      <span className="rise">{label}</span>
      <svg aria-hidden viewBox="0 0 12 12" className="rise-arrow ml-1 inline-block size-[0.75em] align-[-0.05em]" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9L9 3M4 3H9V8" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
