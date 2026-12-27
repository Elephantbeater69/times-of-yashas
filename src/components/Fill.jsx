import { content } from "../data/content.js";

// Shows the value from content.js, or a dotted placeholder if it is still empty.
export default function Fill({ k }) {
  const entry = content[k];
  if (!entry) return <span className="fill">[{k}]</span>;
  return entry.value ? <>{entry.value}</> : <span className="fill">[{entry.label}]</span>;
}
