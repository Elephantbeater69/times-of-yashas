import { theses } from "../data/theses.js";

export default function Theses() {
  return (
    <div className="body theses-page">
      <div className="st s6 nl center">
        <div className="kick">A Disputation</div>
        <h2 className="h-l">The 95 Theses of Yashas</h2>
        <p className="deck">Upon the Power and Efficacy of Everything, nailed to the notice board of Hennur</p>
      </div>
      <div className="st s6 nl">
        <ol className="theses">
          {theses.map((t, i) => (
            <li key={i}>
              <b>{i + 1}.</b> {t}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
