export default function Box({ title, children, className = "" }) {
  return (
    <div className={`box ${className}`}>
      <h3>{title}</h3>
      {children}
    </div>
  );
}
