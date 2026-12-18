import { Link, useParams } from "react-router-dom";
import { legalPages } from "../data";
import { useTitle } from "../components/Layout";

export default function Legal() {
  const { slug } = useParams();
  const page = legalPages[slug];
  useTitle(page ? page.title : "Legal");

  if (!page) {
    return (
      <div className="page narrow">
        <h1>Page not found.</h1>
        <Link to="/">Home</Link>
      </div>
    );
  }

  return (
    <div className="page narrow legal">
      <h1>{page.title}</h1>
      {page.body.map((p) => (
        <p key={p.slice(0, 32)}>{p}</p>
      ))}
    </div>
  );
}
