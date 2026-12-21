import { Fragment } from 'react';

// The stats column's headings set the first letter of each capitalised word bigger ("Combat Stats", "Stats de
// Combat"): small words like "de" stay plain.
const isCapital = (letter: string) => letter !== letter.toLowerCase();

const DropCaps = ({ text }: { text: string }) => (
  <>
    {text.split(' ').map((word, i) => (
      <Fragment key={i}>
        {i > 0 && ' '}
        {isCapital(word[0]) ? (
          <>
            <span>{word[0]}</span>
            {word.slice(1)}
          </>
        ) : (
          word
        )}
      </Fragment>
    ))}
  </>
);

export default DropCaps;
