import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { collections, kinds, productPath, products } from "../data";
import { Mark } from "../components/Icons";
import { useTitle } from "../components/Layout";

export default function Products() {
  useTitle("Products");
  const [params, setParams] = useSearchParams();
  const active = params.get("collection") || params.get("kind") || "";

  const list = useMemo(() => {
    const collection = params.get("collection");
    const kind = params.get("kind");
    return products.filter((p) => {
      if (collection && p.collection !== collection) return false;
      if (kind && p.kind !== kind) return false;
      return true;
    });
  }, [params]);

  function toggle(key, value) {
    const next = new URLSearchParams(params);
    if (params.get(key) === value) next.delete(key);
    else {
      next.delete("collection");
      next.delete("kind");
      next.set(key, value);
    }
    setParams(next);
  }

  return (
    <div className="page products-page">
      <h1>
        Our products are made to last.
        <br />
        Take your time exploring.
      </h1>
      <div className="filters">
        {collections.map((c) => (
          <button
            key={c.id}
            className={params.get("collection") === c.id ? "filter on" : "filter"}
            onClick={() => toggle("collection", c.id)}
          >
            <img src={c.thumb} alt="" />
            <span style={{ background: c.tone }}>
              <Mark name={c.id} size={14} /> {c.id}
            </span>
          </button>
        ))}
        {kinds.map((k) => (
          <button
            key={k.id}
            className={params.get("kind") === k.id ? "filter on" : "filter"}
            onClick={() => toggle("kind", k.id)}
          >
            <img src={k.image} alt="" />
            <span>
              <Mark name={k.id} size={14} /> {k.id}
            </span>
          </button>
        ))}
      </div>
      <p className="count">
        {list.length} {list.length === 1 ? "product" : "products"}
        {active ? ` · ${active}` : ""}
      </p>
      <div className="product-grid">
        {list.map((p) => (
          <Link key={p.slug} to={productPath(p)} className="product-card">
            <div className="product-card-top">
              <h2>{p.name}</h2>
              <span className="chip ghost">
                <Mark name={p.collection} size={13} /> {p.collection}
              </span>
            </div>
            <img src={p.image} alt={p.name} />
            {p.colors && (
              <div className="swatches">
                {p.colors.slice(0, 4).map((c) => (
                  <i key={c} style={{ background: c }} />
                ))}
                <em>+4</em>
              </div>
            )}
          </Link>
        ))}
      </div>
      {list.length === 0 && <p className="empty">Nothing in this selection yet.</p>}
    </div>
  );
}
