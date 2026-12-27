import Fill from "../components/Fill.jsx";
import Photo from "../components/Photo.jsx";
import Box from "../components/Box.jsx";

export default function Letters() {
  return (
    <div className="body r3">
      <div className="st s6 nl">
        <div className="kick">Gossip &amp; Letters</div>
        <h2 className="h-l">Letters to the Editor</h2>
        <p className="deck">Readers write in about Yashas</p>
      </div>
      <div className="st s4 nl">
        <div className="txt">
          <p className="letter">&ldquo;<Fill k="letter1" />.&rdquo; <em>Signed, <Fill k="letter1From" />.</em></p>
          <p className="letter">&ldquo;<Fill k="letter2" />.&rdquo; <em>Signed, <Fill k="letter2From" />.</em></p>
        </div>
        <Photo id="embarrassing" caption="Another embarrassing photo." h={7} pos="center 30%" />
      </div>
      <aside className="st s2">
        <Box title="Weather">
          <p>
            Today: mostly debugging, with scattered out-of-memory errors on a 6 GB GPU. Chance of a successful training
            run: <Fill k="trainChance" />.
          </p>
        </Box>
        <Box title="Horoscope">
          <p><Fill k="horoscope" />.</p>
        </Box>
      </aside>
      <div className="st s6 top notice">
        <b>OBITUARY.</b> Free time, passed away peacefully during the fourth semester. Survived by assignments.
      </div>
    </div>
  );
}
