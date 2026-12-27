import Fill from "../components/Fill.jsx";
import Photo from "../components/Photo.jsx";
import Box from "../components/Box.jsx";
import Fact from "../components/Fact.jsx";
import Briefs from "../components/Briefs.jsx";

const inside = [
  ["Schooling", 2], ["College", 3], ["Hobbies", 4], ["Confessions", 5], ["Letters", 6],
  ["MindBridge", 7], ["Tech Desk", 8], ["The 95 Theses", 9], ["Classifieds", 10],
];

export default function Birth() {
  return (
    <div className="body r2">
      <div className="st s4 nl">
        <div className="kick">The History of Yashas</div>
        <h2 className="h-xl">A Star Is Born</h2>
        <p className="deck">Doctors, relatives and one confused pigeon confirm arrival</p>
        <Photo id="baby" caption={<>Baby Yashas, <Fill k="birthYear" />.</>} h={7.5} pos="35% 25%" />
        <div className="txt c2 tight">
          <p className="dc">
            On <Fill k="dob" />, in <Fill k="birthplace" />, the world welcomed Yashas. <Fill k="birthDetails" />.
          </p>
          <p>
            Early reports described the infant as <Fill k="temperament" />. His first recorded words were{" "}
            <Fill k="firstWords" />. Experts are still reviewing the footage.
          </p>
          <p>
            Family members recall that <Fill k="earlyStory" />. Continued on page 2.
          </p>
        </div>
      </div>
      <aside className="st s2">
        <Box title="Inside this issue">
          <ul className="idx">
            {inside.map(([l, p]) => (
              <li key={p}><span>{l}</span><b>{p}</b></li>
            ))}
          </ul>
        </Box>
        <Photo id="walker" caption="First set of wheels." h={4.5} pos="center 30%" />
        <Fact>Bengaluru sits roughly 900 metres above sea level.</Fact>
      </aside>
      <div className="st s6 top nl">
        <Briefs
          title="Around Hennur"
          items={[
            ["Pothole declared a water feature", "Commuters say it is deeper than expected and not on any map."],
            ["Auto driver accepts the meter", "Witnesses called the moment calm and suspicious. Nobody was hurt."],
            ["Cat takes charge of parking", "The society committee welcomed the move. The cat has not replied."],
          ]}
        />
      </div>
    </div>
  );
}
