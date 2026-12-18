import { Link } from "react-router-dom";
import { img } from "../data";
import { useTitle } from "../components/Layout";

const points = [
  {
    title: "Materials with a previous life",
    text: "Recycled plastic profiles, durable frames, and surfaces that do not depend on a fresh coat of paint every season.",
  },
  {
    title: "Low maintenance is a climate choice",
    text: "A bench that stays outdoors for years avoids the emissions of replacement, transport, and disposal.",
  },
  {
    title: "Fit the landscape",
    text: "Signage and furniture should clarify a place — a square, a forest, a fairway — without shouting over it.",
  },
];

export default function Sustainability() {
  useTitle("Sustainability");
  return (
    <div className="page sustain">
      <p className="eyebrow">Sustainability</p>
      <h1>We think outdoor furniture should look and feel good while doing good for our planet.</h1>
      <img
        className="sustain-hero"
        src={img("f4f6a9547e8e40bd32975ab1052e2c7428226353-1328x1386.jpg")}
        alt="Berlengas Island, Portugal"
      />
      <div className="points">
        {points.map((p) => (
          <article key={p.title}>
            <h2>{p.title}</h2>
            <p>{p.text}</p>
          </article>
        ))}
      </div>
      <section className="sustain-note">
        <img src={img("25df657b91976f95bd5e0c6e2f0f3445175e09fc-3400x2120.png")} alt="Paiva Walkways" />
        <div>
          <h2>RePlastic, in practice</h2>
          <p>
            The RePlastic collection turns 100% recyclable plastic into furniture, decks, fences,
            and small structures. The point is not a greener brochure. It is a product that can be
            specified once and left in the weather.
          </p>
          <Link className="pill solid dark" to="/products?collection=RePlastic">
            See RePlastic products
          </Link>
        </div>
      </section>
    </div>
  );
}
