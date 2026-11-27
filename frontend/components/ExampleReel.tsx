"use client";

// kept with the component: the dev server has served a stale globals.css after restarts
const REEL_CSS = `
@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.marquee { mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent); }
.marquee-track { animation: marquee 60s linear infinite reverse; }
.marquee-reverse { animation-duration: 75s; }
.marquee:hover .marquee-track, .marquee:focus-within .marquee-track { animation-play-state: paused; }
`;

const CHIP =
  "shrink-0 whitespace-nowrap rounded-full border border-zinc-800 px-4 py-2 text-sm text-zinc-300 hover:border-zinc-600 hover:bg-zinc-900";

function Row({ items, reverse, onPick }: { items: string[]; reverse?: boolean; onPick: (q: string) => void }) {
  const copy = (hidden: boolean) => (
    <div className={`flex gap-2 pr-2 ${hidden ? "marquee-dup" : ""}`} aria-hidden={hidden || undefined}>
      {items.map((q) => (
        <button key={q} type="button" tabIndex={hidden ? -1 : undefined} onClick={() => onPick(q)} className={CHIP}>
          {q}
        </button>
      ))}
    </div>
  );
  return (
    <div className="marquee w-full overflow-hidden">
      <div className={`marquee-track flex w-max ${reverse ? "marquee-reverse" : ""}`}>
        {copy(false)}
        {copy(true)}
      </div>
    </div>
  );
}

export default function ExampleReel({ examples, onPick }: { examples: string[]; onPick: (q: string) => void }) {
  const half = Math.ceil(examples.length / 2);
  return (
    <div className="w-full space-y-3">
      <style>{REEL_CSS}</style>
      <p className="text-center text-sm text-zinc-500">Why not start with one of these?</p>
      <Row items={examples.slice(0, half)} onPick={onPick} />
      <Row items={examples.slice(half)} reverse onPick={onPick} />
    </div>
  );
}
