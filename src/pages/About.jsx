import { Link } from "react-router-dom";
import { img, jobs, team, timeline } from "../data";
import { useTitle } from "../components/Layout";

export default function About() {
  useTitle("About");
  return (
    <div className="about">
      <section className="about-hero">
        <div className="mega" aria-label="Floema">
          <img
            src={img("e18d7217d3b3a2ef9b258fe59878f2eae22e12db-3840x1802.png")}
            alt=""
          />
          <span>
            loema<sup>®</sup>
          </span>
        </div>
        <div className="about-hero-copy">
          <h2>
            Rethinking spaces
            <br />
            beyond expectations
          </h2>
          <a href="#story">Here’s how we do it ↓</a>
        </div>
        <Link to="/about#careers" className="work-card">
          <img src={img("b0b035e38fdba791021c56bb46ef95bd1b9468ae-364x504.jpg")} alt="" />
          <p>We’re looking for passionate minds to be part of our journey.</p>
          <span className="pill solid">Work with us</span>
        </Link>
      </section>

      <section className="about-statement" id="story">
        <h2>The nature of what endures is the only track we follow.</h2>
        <p>
          Public and private entities partner with us to develop safe communities and responsible
          spaces.
        </p>
      </section>

      <section className="timeline">
        <p className="eyebrow">Our history</p>
        <ol>
          {timeline.map((item) => (
            <li key={item.year}>
              <h3>{item.year}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="pillars">
        <article>
          <h3>We Design</h3>
          <p>Function, proportion, and a material that can live outside without a yearly rescue.</p>
        </article>
        <article>
          <h3>We Build</h3>
          <p>Workshops in Condeixa turn drawings into frames, profiles, and panels that match.</p>
        </article>
        <article>
          <h3>We Implement</h3>
          <p>Installation is part of the product. A sign that leans is a sign that failed.</p>
        </article>
      </section>

      <section className="rooted">
        <div>
          <p className="eyebrow">Guided by innovation ↓</p>
          <h3>Rooted thinking</h3>
          <p>
            Designing solutions requires imagination, testing, and problem-solving — especially when
            sustainability is the primary concern. At Floema, functionality, precision, and
            durability have to arrive together.
          </p>
        </div>
        <img src={img("4c1a919b5e7601c1bf188b28c2cdf4aef3d228f2-1054x600.jpg")} alt="Design studio work" />
      </section>

      <section className="team">
        <div className="team-grid">
          {team.map((person) => (
            <figure key={person.name}>
              <img src={person.image} alt={person.name} />
              <figcaption>
                <strong>{person.name}</strong>
                <span>{person.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <h2>Each person has their own type of talent. At Floema, there is a place for everyone.</h2>
        <p>
          We are committed to making a real impact. We believe design has the power to improve
          lives, and every day we work to shape a better future.
        </p>
      </section>

      <section className="careers" id="careers">
        <p className="eyebrow">Careers in Floema</p>
        <h2>We’re looking for passionate minds to be part of our journey.</h2>
        <p className="muted">{jobs.length} open positions ↓</p>
        <ul>
          {jobs.map((job) => (
            <li key={job.title}>
              <div>
                <strong>{job.title}</strong>
                <span>
                  {job.place} · {job.type}
                </span>
              </div>
              <a
                className="pill"
                href="https://floema.zohorecruit.eu/jobs/Recrutamento"
                target="_blank"
                rel="noreferrer"
              >
                Apply
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
