import React from "react";
import { ChevronDown } from "lucide-react";

function splitReply(text: string) {
  const [first, ...rest] = text.trim().split(/\r?\n(?=#{1,3}[ \t]+)/);
  let lead = first.replace(/^#{1,3}[ \t]+/, "").trim();
  const sections = rest.map((part) => {
    const [title, ...lines] = part.split(/\r?\n/);
    return { title: title.replace(/^#{1,3}[ \t]+/, "").trim(), body: lines.join("\n").trim() };
  });

  // Preserve the first sentence even if a reply has a long preamble or no headings.
  if (lead.length > 150) {
    const opening = lead.match(/^.+?(?:[.!?。！？](?:\*\*)?(?=\s|$)|\n)/);
    if (opening && opening[0].length < lead.length) {
      sections.unshift({
        title: sections.length ? "More information" : "View details",
        body: lead.slice(opening[0].length).trim(),
      });
      lead = opening[0].trim();
    }
  }
  return { lead, sections };
}

function inline(text: string) {
  return text
    .split(/\*\*([^*\n]+)\*\*/g)
    .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

function Prose({ text }: { text: string }) {
  const blocks: React.ReactNode[] = [];
  let items: string[] = [];
  function flush() {
    if (!items.length) return;
    blocks.push(
      <ul key={blocks.length}>
        {items.map((item, i) => (
          <li key={i}>{inline(item)}</li>
        ))}
      </ul>,
    );
    items = [];
  }

  for (const line of text.split(/\r?\n/).map((s) => s.trim())) {
    if (/^[-*] +/.test(line)) {
      items.push(line.slice(2).trim());
    } else if (line) {
      flush();
      blocks.push(<p key={blocks.length}>{inline(line)}</p>);
    }
  }
  flush();
  return <>{blocks}</>;
}

function reveal(event: React.SyntheticEvent<HTMLDetailsElement>) {
  const section = event.currentTarget;
  const feed = section.closest(".feed");
  if (!section.open || !feed) return;
  const bounds = feed.getBoundingClientRect();
  const { top, bottom } = section.getBoundingClientRect();
  // Scroll only the conversation, keeping the expanded title in view.
  const delta = Math.min(bottom - bounds.bottom + 12, top - bounds.top - 12);
  if (delta > 0) feed.scrollTop += delta;
}

export function AssistantReply({ text }: { text: string }) {
  const { lead, sections } = splitReply(text);
  return (
    <div className={"bubble assistant" + (sections.length ? " withDetails" : "")}>
      <div className="replyLead">
        <Prose text={lead} />
      </div>
      {sections.map(({ title, body }, i) => (
        <details key={i} onToggle={reveal}>
          <summary>
            <span>{inline(title)}</span>
            <ChevronDown size={16} aria-hidden="true" />
          </summary>
          <div className="replyBody">
            <Prose text={body} />
          </div>
        </details>
      ))}
    </div>
  );
}
