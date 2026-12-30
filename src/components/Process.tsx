import { PROCESS_CONTENT } from '../data/portfolio';
import { Eyebrow } from './ui/Eyebrow';

export function Process() {
  return (
    <div id="processo" className="mt-16 pt-14 border-t border-line">
      <div className="reveal-up flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div className="flex flex-col gap-2">
          <Eyebrow>{PROCESS_CONTENT.eyebrow}</Eyebrow>
          <h3 className="font-display font-bold text-[26px] sm:text-[32px] leading-[1.1] tracking-[-0.02em] text-ink">
            {PROCESS_CONTENT.title}
          </h3>
        </div>
        <p className="font-body text-[15px] sm:text-[16px] text-ink-soft max-w-md">
          {PROCESS_CONTENT.subtitle}
        </p>
      </div>

      <div className="process-timeline relative">
        <div
          aria-hidden="true"
          className="absolute bottom-7 left-1/2 top-7 w-[4px] -translate-x-1/2 overflow-hidden rounded-full bg-line"
        >
          <div className="process-line-v w-full h-full bg-gradient-to-b from-cobalt via-cobalt to-lime origin-top" />
        </div>

        <ol className="relative z-10 grid grid-cols-[minmax(0,1fr)_3.5rem_minmax(0,1fr)] gap-y-8">
          {PROCESS_CONTENT.steps.map((item, index) => (
            <li
              key={item.step}
              className="process-step col-span-3 grid min-h-[150px] grid-cols-subgrid items-start"
            >
              <div
                className={`pt-1 ${
                  index % 2 === 0
                    ? 'col-start-1 row-start-1 pr-3 text-right sm:pr-5'
                    : 'col-start-3 row-start-1 pl-3 text-left sm:pl-5'
                }`}
              >
                <h4 className="font-display text-[17px] font-bold leading-[1.2] text-ink sm:text-[20px]">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-pretty font-body text-[13px] leading-[1.5] text-ink-soft sm:text-[15px] sm:leading-[1.55]">
                  {item.description}
                </p>
              </div>

              <div className="process-step-circle relative isolate col-start-2 row-start-1 flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border-4 border-canvas bg-cobalt sm:h-14 sm:w-14">
                <span className="process-step-fill absolute inset-0 z-0 scale-0 rounded-full bg-lime" />
                <span className="process-step-before relative z-10 font-display text-[16px] font-bold tabular-nums text-lime sm:text-[18px]">
                  {item.step}
                </span>
                <span
                  aria-hidden="true"
                  className="process-step-after absolute inset-0 z-10 flex items-center justify-center font-display text-[16px] font-bold tabular-nums text-on-lime opacity-0 sm:text-[18px]"
                >
                  {item.step}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
