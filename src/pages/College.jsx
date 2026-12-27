import Fill from "../components/Fill.jsx";
import Photo from "../components/Photo.jsx";
import Box from "../components/Box.jsx";
import Fact from "../components/Fact.jsx";

export default function College() {
  return (
    <div className="body r2">
      <div className="st s4 nl">
        <div className="kick">Higher Education</div>
        <h2 className="h-l">Student Enrols in AI &amp; Data Science; Machines Nervous</h2>
        <p className="deck">Nitte Meenakshi Institute of Technology, Bengaluru</p>
        <Photo id="campus" caption="Yashas and friends outside the department staff room." h={9} pos="center 60%" />
        <div className="txt c2">
          <p className="dc">
            Yashas is a final-year student of AI &amp; Data Science Engineering at NMIT, Bengaluru. He graduates in 2027
            with a CGPA of 8.44.
          </p>
          <p>
            Outside the lecture hall, he completed an internship at Bharat Electronics Limited, in the AIML lab of the
            software department. He worked independently on models and datasets as part of a small team.
          </p>
          <p>
            His applied work spans three fields: biomedical signals, speech and language, and computer vision.{" "}
            <Fill k="campusStory" />.
          </p>
        </div>
      </div>
      <aside className="st s2">
        <Box title="At a Glance">
          <p>Degree: B.E., AI &amp; Data Science</p>
          <p>Graduating: 2027</p>
          <p>CGPA: 8.44</p>
          <p>Internship: Bharat Electronics Limited</p>
        </Box>
        <Fact>OpenAI trained Whisper, the speech model behind one of Yashas's projects, on 680,000 hours of audio.</Fact>
        <Box title="Campus Notices">
          <p><Fill k="campusNotice" /></p>
        </Box>
      </aside>
      <div className="st s6 top ticker">
        MARKETS &nbsp;&middot;&nbsp; Canteen samosa &#9650; &nbsp;&middot;&nbsp; Attendance &#9660; &nbsp;&middot;&nbsp; Last-minute
        submissions &#9650;&#9650; &nbsp;&middot;&nbsp; Sleep &#9660;&#9660;
      </div>
    </div>
  );
}
