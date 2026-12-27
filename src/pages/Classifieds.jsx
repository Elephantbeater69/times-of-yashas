import Fill from "../components/Fill.jsx";
import Box from "../components/Box.jsx";
import Fact from "../components/Fact.jsx";
import { links } from "../data/content.js";

export default function Classifieds() {
  return (
    <div className="body">
      <div className="st s4 nl">
        <Box title="Wanted" className="big">
          <p>
            Machine learning and data roles. Applicant is a final-year AI &amp; Data Science student with experience in
            EEG signals, speech and computer vision. Available from 2027, earlier for internships.
          </p>
        </Box>
      </div>
      <div className="st s2">
        <Box title="For Sale">
          <p>One Mandarin speech recogniser, about 39% WER. Slightly used. No refunds.</p>
        </Box>
      </div>
      <div className="st s2 nl">
        <Box title="Lost &amp; Found">
          <p>One Whisper checkpoint, last seen around epoch 3. Reward: none. Gratitude: limited.</p>
        </Box>
      </div>
      <div className="st s2">
        <Box title="Services Offered">
          <p>EEG signal processing, speech models and computer vision. Aquariums and mushrooms by arrangement.</p>
        </Box>
      </div>
      <div className="st s2">
        <Box title="Personals">
          <p><Fill k="personalAd" /></p>
        </Box>
      </div>
      <div className="st s3 nl">
        <Box title="Coming Next Issue">
          <p><Fill k="nextIssue" /></p>
        </Box>
        <Fact>Honey barely spoils: it is low in water and acidic, so very little can grow in it.</Fact>
      </div>
      <div className="st s3">
        <Box title="Contact the Editor">
          <p>GitHub: <a href={links.github}>github.com/Elephantbeater69</a></p>
          <p>Email: <Fill k="email" /></p>
          <p>LinkedIn: <Fill k="linkedin" /></p>
        </Box>
      </div>
      <p className="fine">Some stories in this issue are satire. Thank you for reading The Times of Yashas.</p>
    </div>
  );
}
