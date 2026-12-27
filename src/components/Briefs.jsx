// A strip of short news items. items: [[headline, text], ...] (text can be JSX)
export default function Briefs({ title, items }) {
  return (
    <div className="briefs">
      <div className="briefs-t">{title}</div>
      <div className="briefs-g" style={{ gridTemplateColumns: `repeat(${items.length}, 1fr)` }}>
        {items.map(([h, t], i) => (
          <div key={i} className="brief">
            <h4>{h}</h4>
            <p>{t}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
