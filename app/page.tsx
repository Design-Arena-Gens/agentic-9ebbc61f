const detailShots = [
  {
    title: "Eyes",
    description:
      "Wide, luminous irises brimming with innocent curiosity, rimmed by delicate lashes." 
  },
  {
    title: "Fur",
    description:
      "Soft white and misty grey strands layered like downy silk, catching rim light along the cheeks." 
  },
  {
    title: "Garments",
    description:
      "Hand-me-down linen tunic and weathered suspenders in muted earth tones, textured with subtle wear." 
  },
  {
    title: "Mood",
    description:
      "Quiet wonder framed by a shallow depth of field and warm, cinematic bokeh." 
  }
];

export default function Home() {
  return (
    <main className="page">
      <section className="hero">
        <div className="frame">
          <div className="portrait">
            <div className="bokeh-layer" aria-hidden />
            <div className="subject" aria-hidden>
              <div className="ear ear-left" />
              <div className="ear ear-right" />
              <div className="head">
                <div className="fur-highlight" />
                <div className="eye eye-left">
                  <div className="eye-spark" />
                </div>
                <div className="eye eye-right">
                  <div className="eye-spark" />
                </div>
                <div className="nose" />
                <div className="mouth" />
                <div className="cheek cheek-left" />
                <div className="cheek cheek-right" />
              </div>
              <div className="collar" />
              <div className="shoulders" />
              <div className="tunic" />
            </div>
            <div className="grain" aria-hidden />
          </div>
        </div>
        <div className="copy">
          <h1>Rabbit-Child Portrait Study</h1>
          <p>
            Cinematic close-up of a four-year-old rabbit-human hybrid captured in tactile,
            lifelike detail. Natural light shapes the gentle face while a soft-focus
            village bokeh cradles the frame.
          </p>
          <div className="details">
            {detailShots.map((item) => (
              <article key={item.title} className="detail-card">
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
