import { Link } from "react-router-dom";
import { articles } from "../data";
import { useTitle } from "../components/Layout";

export default function Journal() {
  useTitle("Journal");
  return (
    <div className="page journal">
      <p className="eyebrow">Journal</p>
      <h1>Notes from the places we furnish.</h1>
      <div className="journal-list">
        {articles.map((a) => (
          <Link key={a.slug} to={`/journal/${a.slug}`} className="journal-card">
            <img src={a.image} alt="" />
            <div>
              <p>
                {a.category} · {a.date}
              </p>
              <h2>{a.title}</h2>
              <span>{a.excerpt}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
