import Fill from "../components/Fill.jsx";
import Photo from "../components/Photo.jsx";
import Box from "../components/Box.jsx";
import Fact from "../components/Fact.jsx";

export default function Hobbies() {
  return (
    <div className="body">
      <div className="st s6 nl">
        <div className="kick">Leisure &amp; Pursuits</div>
        <h2 className="h-xl">What He Does When Nobody Is Watching</h2>
        <p className="deck">Hobbies, habits and questionable decisions</p>
      </div>
      <div className="st s6 nl">
        <Photo id="hobby" caption="One of Yashas's aquascapes." h={9} pos="center 55%" />
      </div>
      <div className="st s2 nl">
        <h3 className="h-m">Aquascaping</h3>
        <div className="txt">
          <p>Yashas builds underwater gardens in glass tanks, arranging rock, wood and plants into landscapes the fish never asked for. <Fill k="aquaStory" />.</p>
        </div>
      </div>
      <div className="st s2">
        <h3 className="h-m">Mushrooms</h3>
        <div className="txt">
          <p>He grows mushrooms at home, a hobby that rewards patience and punishes optimism. <Fill k="mushroomStory" />.</p>
        </div>
      </div>
      <div className="st s2">
        <h3 className="h-m">Trekking</h3>
        <div className="txt">
          <p>When the screens get too much, he heads for the hills. <Fill k="trekStory" />.</p>
        </div>
      </div>
      <div className="st s4 top nl">
        <Box title="Languages">
          <p>Spoken: <Fill k="lang1" /> (<Fill k="lang1Level" />), <Fill k="lang2" /> (<Fill k="lang2Level" />), <Fill k="lang3" /> (<Fill k="lang3Level" />)</p>
          <p>Code: Python, SQL</p>
        </Box>
      </div>
      <div className="st s2 top">
        <Fact>Fungi are more closely related to animals than to plants.</Fact>
      </div>
    </div>
  );
}
