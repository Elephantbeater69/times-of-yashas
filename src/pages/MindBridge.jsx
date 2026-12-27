import Photo from "../components/Photo.jsx";
import Box from "../components/Box.jsx";
import Fact from "../components/Fact.jsx";
import { links } from "../data/content.js";

export default function MindBridge() {
  return (
    <div className="body r2">
      <div className="st s6 nl">
        <div className="kick">Special Report: Science</div>
        <h2 className="h-xl">Engineers Teach Brain Waves to Talk Back</h2>
        <p className="deck">MindBridge: EEG-based closed-loop neurostimulation</p>
      </div>
      <aside className="st s2 nl">
        <Box title="The Facts">
          <p>Domain: biomedical signals</p>
          <p>Team: Yashas and Nathreek</p>
          <p>Code: <a href={links.mindbridge}>github.com/Elephantbeater69/MindBridge</a></p>
        </Box>
        <Fact>The human brain runs on roughly 20 watts, about the power of a dim light bulb.</Fact>
      </aside>
      <div className="st s4">
        <Photo id="mindbridge" caption="The team. Names to be added." h={9} pos="center 30%" />
        <div className="txt c2">
          <p className="dc">
            Yashas and teammate Nathreek built MindBridge, a closed-loop system that reads EEG, decodes brain state and
            feeds the result back into neurostimulation. It is the most complex project on his desk.
          </p>
          <p>
            The system was trained on a 128-channel setup. The team is now moving it to a 14-channel Emotiv headset,
            which means retraining, a new input layer and refitted spatial filters.
          </p>
        </div>
        <div className="flow">
          <span>EEG</span><i>&rarr;</i><span>Decode</span><i>&rarr;</i><span>Stimulate</span><i>&rarr;</i><span>Re-measure</span>
        </div>
      </div>
    </div>
  );
}
