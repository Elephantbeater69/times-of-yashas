import Fill from "../components/Fill.jsx";
import Photo from "../components/Photo.jsx";
import Box from "../components/Box.jsx";
import Briefs from "../components/Briefs.jsx";

export default function School() {
  return (
    <div className="body r3">
      <div className="st s6 nl">
        <div className="kick">Schooling</div>
        <h2 className="h-xl">School Days: A Retrospective</h2>
        <p className="deck">Former classmates break their silence</p>
      </div>
      <aside className="st s2 nl">
        <Photo id="group" caption="The early gang. Names to be added." h={10} pos="center 30%" />
        <Box title="Report Card">
          <p>Maths: <Fill k="mathsRemark" /></p>
          <p>Science: <Fill k="scienceRemark" /></p>
          <p>Conduct: <Fill k="conductRemark" /></p>
        </Box>
      </aside>
      <div className="st s4">
        <Photo id="school" caption="School days. Names to be added." h={8} pos="center 35%" />
        <div className="txt c2">
          <p className="dc">
            Yashas began his education at <Fill k="firstSchool" />, where teachers noted <Fill k="teacherNotes" />. His
            favourite subject was <Fill k="favSubject" />; his least favourite was <Fill k="leastSubject" />.
          </p>
          <p>
            Between <Fill k="classFrom" /> and <Fill k="classTo" />, he moved on to <Fill k="nextSchool" />.
          </p>
          <p className="pull">&ldquo;<Fill k="teacherQuote" />.&rdquo; A teacher, on condition of anonymity.</p>
        </div>
      </div>
      <div className="st s6 top nl">
        <Briefs
          title="Local Notes"
          items={[
            ["Tamarind tree wins Most Shade", "Now in its tenth year of service, it thanked residents for standing under it."],
            ["Coffee queue enters 40th minute", "Patience among those waiting is reported as above average."],
            [<Fill k="localNews1" />, ""],
          ]}
        />
      </div>
    </div>
  );
}
