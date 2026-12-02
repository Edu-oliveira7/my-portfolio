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
  const isCobalt = theme === 'cobalt';
  const trackClass = direction === 'left' ? 'marquee-track-left' : 'marquee-track-right';

  const renderSequence = (keyPrefix: string) =>
    items.map((item, idx) => (
      <span key={`${keyPrefix}-${item}-${idx}`} className="inline-flex items-center gap-6 sm:gap-8 shrink-0">
        <span
          className={`font-['Space_Grotesk'] font-bold text-[18px] sm:text-[22px] tracking-[0.04em] uppercase whitespace-nowrap ${
            isCobalt
              ? idx % 2 === 0
                ? 'text-[#D9F24A]'
                : 'text-[#F8FAFC]'
              : 'text-[#1D3FBF]'
          }`}
        >
          {item}
        </span>
        <span
          aria-hidden="true"
          className={`text-[16px] sm:text-[18px] ${
            isCobalt ? 'text-[#D9F24A]' : 'text-[#0A2540]'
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
          ? 'bg-[#1D3FBF] border-y-2 border-[#D9F24A]'
          : 'bg-[#E8EDFB] border-y border-[#D5DCE8]'
      }`}
    >
      <div className={`flex w-max items-center gap-6 sm:gap-8 ${trackClass}`}>
        <div className="flex items-center gap-6 sm:gap-8 shrink-0 pr-6 sm:pr-8">
          {renderSequence('a')}
        </div>
        <div className="flex items-center gap-6 sm:gap-8 shrink-0 pr-6 sm:pr-8">
          {renderSequence('b')}
        </div>
      </div>
    </div>
  );
}
