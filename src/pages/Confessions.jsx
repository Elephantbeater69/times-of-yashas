import Fill from "../components/Fill.jsx";
import Photo from "../components/Photo.jsx";
import Box from "../components/Box.jsx";

export default function Confessions() {
  return (
    <div className="body r3">
      <div className="st s6 nl">
        <div className="kick">Confessions &middot; Exclusive</div>
        <h2 className="h-xxl">Hennur Man Chases Dog in Underwear</h2>
        <p className="deck">The story he hoped we would not print</p>
      </div>
      <aside className="st s2 nl">
        <Photo id="dog" caption="Evidence: the dog, unbothered." h={9} pos="center 30%" />
        <Photo id="confession" caption="The accused, shortly afterwards." h={5} pos="center 40%" />
        <Box title="Statement from the Accused">
          <p>&ldquo;<Fill k="confDenial" />.&rdquo;</p>
        </Box>
      </aside>
      <div className="st s4">
        <div className="txt c2">
          <p className="dc">
            Residents of Hennur were left stunned <Fill k="confWhen" /> when local engineering student Yashas was seen
            chasing a dog in his underwear. Asked why, he said: <Fill k="confWhy" />.
          </p>
          <p>Eyewitnesses reported <Fill k="confReaction" />. The dog has not commented.</p>
          <h3 className="h-m" style={{ columnSpan: "all" }}>Second Incident: <Fill k="confTitle2" /></h3>
          <p><Fill k="confStory2" />.</p>
        </div>
      </div>
      <div className="st s6 top">
        <div className="ad">
          <span>ADVERTISEMENT</span>
          <b>LEASHES, BELTS &amp; TROUSERS</b>
          <i>For all occasions where dignity is required. Hennur Hardware Co.</i>
        </div>
      </div>
    </div>
  );
}
