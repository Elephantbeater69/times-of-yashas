import Photo from "../components/Photo.jsx";

export default function Projects() {
  return (
    <div className="body r3">
      <div className="st s6 nl">
        <div className="kick">Technology Desk</div>
        <h2 className="h-l">Two More Models Leave the Lab</h2>
        <p className="deck">Speech and vision projects reach the public</p>
      </div>
      <div className="st s4 nl">
        <h3 className="h-m">Whisper Learns Mandarin; 39% Error Rate &ldquo;Cautiously Optimistic&rdquo;</h3>
        <div className="txt c2">
          <p className="dc">
            Yashas fine-tuned Whisper-small on Common Voice 16.1 (zh-TW). A MarianMT layer translates the transcript and
            a Tkinter GUI sits on top.
          </p>
          <p>
            After 3 epochs the validation word error rate stood at about 39%. The model was trained on an RTX 4050
            with 6 GB of VRAM. The GPU was not consulted.
          </p>
        </div>
        <div className="meter-box">
          <span>Word error rate</span>
          <div className="meter"><i /></div>
          <small>~39% after 3 epochs</small>
        </div>
      </div>
      <div className="st s2">
        <h3 className="h-m">YOLOv8 Spots Weeds; Crops Unbothered</h3>
        <Photo id="weed" caption="The model, thinking about weeds." h={5} />
        <div className="txt">
          <p>
            YOLOv8 locates plants and a custom CNN classifies each as sesame crop or weed, served through a Flask app.
            Trained on 1,300 Kaggle images.
          </p>
        </div>
      </div>
      <div className="st s6 top ticker">
        MARKETS &nbsp;&middot;&nbsp; GPU VRAM: 6 GB (flat) &nbsp;&middot;&nbsp; Filter coffee &#9650; &nbsp;&middot;&nbsp; Patience &#9660;
        &nbsp;&middot;&nbsp; Commits &#9650; &nbsp;&middot;&nbsp; Sleep &#9660;
      </div>
    </div>
  );
}
