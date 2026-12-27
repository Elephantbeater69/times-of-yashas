export default function Fact({ children }) {
  return (
    <div className="fact">
      <h3>Did you know?</h3>
      <p>{children}</p>
    </div>
  );
}
