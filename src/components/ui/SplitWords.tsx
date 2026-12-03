import { Fragment, type ReactNode } from 'react';

interface SplitWordsProps {
  text: string;
  renderWord?: (word: string, index: number) => ReactNode;
}

export function SplitWords({ text, renderWord }: SplitWordsProps) {
  const words = text.split(/\s+/);

  return (
    <>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="split-word-mask inline-block overflow-hidden align-bottom">
            <span className="split-word inline-block">
              {renderWord ? renderWord(word, index) : word}
            </span>
          </span>
          {index < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </>
  );
}
