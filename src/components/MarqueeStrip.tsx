import { useEffect, useRef, useState } from 'react';

interface MarqueeStripProps {
  items: string[];
  direction?: 'left' | 'right';
  theme?: 'cobalt' | 'tint';
}

export function MarqueeStrip({
  items,
  direction = 'left',
  theme = 'cobalt',
}: MarqueeStripProps) {
  const firstSequenceRef = useRef<HTMLDivElement>(null);
  const [repeatCount, setRepeatCount] = useState(2);
  const isCobalt = theme === 'cobalt';
  const trackClass = direction === 'left' ? 'marquee-track-left' : 'marquee-track-right';

  useEffect(() => {
    let active = true;
    const updateRepeatCount = () => {
      const sequence = firstSequenceRef.current;
      if (!sequence || sequence.clientWidth === 0) return;
      const singlePassWidth = sequence.scrollWidth / repeatCount;
      const nextCount = Math.max(2, Math.ceil(window.innerWidth / singlePassWidth) + 1);
      if (active) setRepeatCount((current) => (current === nextCount ? current : nextCount));
    };

    document.fonts.ready.then(updateRepeatCount);
    window.addEventListener('resize', updateRepeatCount);
    return () => {
      active = false;
      window.removeEventListener('resize', updateRepeatCount);
    };
  }, [items, repeatCount]);

  const repeatedItems = Array.from(
    { length: repeatCount * items.length },
    (_, index) => items[index % items.length],
  );

  const renderSequence = (keyPrefix: string) =>
    repeatedItems.map((item, idx) => (
      <span key={`${keyPrefix}-${item}-${idx}`} className="inline-flex items-center gap-6 sm:gap-8 shrink-0">
        <span
          className={`font-display font-bold text-[18px] sm:text-[22px] tracking-[0.04em] uppercase whitespace-nowrap ${
            isCobalt
              ? idx % 2 === 0
                ? 'text-lime'
                : 'text-canvas'
              : 'text-cobalt'
          }`}
        >
          {item}
        </span>
        <span
          aria-hidden="true"
          className={`text-[16px] sm:text-[18px] ${
            isCobalt ? 'text-lime' : 'text-ink'
          }`}
        >
          ✦
        </span>
      </span>
    ));

  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden py-4 sm:py-5 select-none ${
        isCobalt
          ? 'bg-cobalt border-y-2 border-lime'
          : 'bg-cobalt-tint border-y border-line'
      }`}
    >
      <div
        className={`flex w-max items-center gap-6 sm:gap-8 ${trackClass}`}
        data-marquee-track
        data-marquee-direction={direction}
      >
        <div ref={firstSequenceRef} className="flex items-center gap-6 sm:gap-8 shrink-0 pr-6 sm:pr-8">
          {renderSequence('a')}
        </div>
        <div className="flex items-center gap-6 sm:gap-8 shrink-0 pr-6 sm:pr-8">
          {renderSequence('b')}
        </div>
      </div>
    </div>
  );
}
