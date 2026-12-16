import { Fragment } from "react";

function renderInline(text, keyPrefix) {
  const parts = [];
  const regex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g;
  let lastIndex = 0;
  let match;
  let idx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      parts.push(<strong key={`${keyPrefix}-b-${idx}`}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("`") && token.endsWith("`")) {
      parts.push(<code key={`${keyPrefix}-c-${idx}`}>{token.slice(1, -1)}</code>);
    } else if (token.startsWith("*") && token.endsWith("*")) {
      parts.push(<em key={`${keyPrefix}-i-${idx}`}>{token.slice(1, -1)}</em>);
    }
    lastIndex = match.index + token.length;
    idx += 1;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

export default function FormattedMessage({ text }) {
  const lines = String(text || "").split(/\r?\n/);
  const blocks = [];
  let listItems = [];
  let listOrdered = false;

  const flushList = (keyIdx) => {
    if (!listItems.length) return;
    if (listOrdered) {
      blocks.push(
        <ol key={`ol-${keyIdx}`}>
          {listItems.map((item, i) => (
            <li key={i}>{renderInline(item, `ol-${keyIdx}-${i}`)}</li>
          ))}
        </ol>
      );
    } else {
      blocks.push(
        <ul key={`ul-${keyIdx}`}>
          {listItems.map((item, i) => (
            <li key={i}>{renderInline(item, `ul-${keyIdx}-${i}`)}</li>
          ))}
        </ul>
      );
    }
    listItems = [];
  };

  lines.forEach((rawLine, i) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(i);
      return;
    }

    const bulletMatch = line.match(/^[-*•]\s+(.*)$/);
    const orderedMatch = line.match(/^\d+\.\s+(.*)$/);
    const headingMatch = line.match(/^#{1,4}\s+(.*)$/);

    if (headingMatch) {
      flushList(i);
      blocks.push(<h4 key={`h-${i}`}>{renderInline(headingMatch[1], `h-${i}`)}</h4>);
    } else if (bulletMatch) {
      if (listItems.length && listOrdered) flushList(i);
      listOrdered = false;
      listItems.push(bulletMatch[1]);
    } else if (orderedMatch) {
      if (listItems.length && !listOrdered) flushList(i);
      listOrdered = true;
      listItems.push(orderedMatch[1]);
    } else {
      flushList(i);
      blocks.push(<p key={`p-${i}`}>{renderInline(line, `p-${i}`)}</p>);
    }
  });

  flushList(lines.length);

  return (
    <div className="chat-md">
      {blocks.length ? blocks.map((b, i) => <Fragment key={i}>{b}</Fragment>) : <p>{text}</p>}
    </div>
  );
}
