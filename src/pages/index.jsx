import Birth from "./Birth.jsx";
import School from "./School.jsx";
import College from "./College.jsx";
import Hobbies from "./Hobbies.jsx";
import Confessions from "./Confessions.jsx";
import Letters from "./Letters.jsx";
import MindBridge from "./MindBridge.jsx";
import Projects from "./Projects.jsx";
import Theses from "./Theses.jsx";
import Classifieds from "./Classifieds.jsx";

// Order here = page order (keep an even number of pages).
// Page 1 and the last page show alone; the rest open as two-page spreads.
// Each page file lays out its own headlines and columns.
export const pages = [
  { Body: Birth },
  { Body: School },
  { Body: College },
  { Body: Hobbies },
  { Body: Confessions },
  { Body: Letters },
  { Body: MindBridge },
  { Body: Projects },
  { Body: Theses },
  { Body: Classifieds },
];
