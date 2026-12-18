import { Link, useParams } from "react-router-dom";
import { articles } from "../data";
import { useTitle } from "../components/Layout";

export default function Article() {
  const { slug } = useParams();
  const article = articles.find((a) => a.slug === slug);
  useTitle(article ? article.title : "Journal");

  if (!article) {
    return (
      <div className="page narrow">
        <h1>This story is not in the journal.</h1>
        <Link to="/journal">Back to journal</Link>
      </div>
    );
  }

  const more = articles.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <article className="page article">
      <p className="crumb">
        <Link to="/journal">Journal</Link>
        <span>/</span>
        {article.category}
      </p>
      <h1>{article.title}</h1>
      <p className="muted">{article.date}</p>
      <img src={article.image} alt="" />
      {article.body.map((p) => (
        <p key={p.slice(0, 24)} className="body">
          {p}
        </p>
      ))}
      <aside className="more">
        <p className="eyebrow">More from the journal</p>
        {more.map((a) => (
          <Link key={a.slug} to={`/journal/${a.slug}`}>
            {a.title}
          </Link>
        ))}
      </aside>
    </article>
  );
}
