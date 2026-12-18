import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { collections, findProduct, productPath, products } from "../data";
import { Mark } from "../components/Icons";
import { useTitle } from "../components/Layout";

export default function ProductDetail() {
  const { collection, slug } = useParams();
  const product = findProduct(collection, slug);
  useTitle(product ? product.name : "Product");
  const [sent, setSent] = useState(false);

  if (!product) {
    return (
      <div className="page narrow">
        <h1>This product is not in the replica catalogue.</h1>
        <Link to="/products" className="pill solid dark">
          Back to products
        </Link>
      </div>
    );
  }

  const tone = collections.find((c) => c.id === product.collection)?.tone;
  const related = products.filter((p) => p.collection === product.collection && p.slug !== product.slug).slice(0, 3);

  return (
    <div className="page detail">
      <p className="crumb">
        <Link to="/products">Products</Link>
        <span>/</span>
        <Link to={`/products?collection=${product.collection}`}>{product.collection}</Link>
      </p>
      <div className="detail-grid">
        <div className="detail-visual">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="detail-copy">
          <span className="chip" style={{ background: tone }}>
            <Mark name={product.collection} size={14} /> {product.collection}
          </span>
          <h1>{product.name}</h1>
          <p className="lede">{product.blurb}</p>
          <p className="kind">{product.kind}</p>
          {product.colors && (
            <div className="spec">
              <span>Colors</span>
              <div className="swatches">
                {product.colors.map((c) => (
                  <i key={c} style={{ background: c }} />
                ))}
              </div>
            </div>
          )}
          {product.sizes && (
            <div className="spec">
              <span>Sizes</span>
              <div className="sizes">
                {product.sizes.map((s) => (
                  <em key={s}>{s}</em>
                ))}
              </div>
            </div>
          )}
          <form
            className="enquiry"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <h2>Request information</h2>
            {sent ? (
              <p className="thanks">Received. A project lead would follow up from here.</p>
            ) : (
              <>
                <input required name="name" placeholder="Name *" />
                <input required type="email" name="email" placeholder="Email *" />
                <textarea name="note" rows="4" placeholder="Tell us about the place" />
                <button className="pill solid dark" type="submit">
                  Send
                </button>
              </>
            )}
          </form>
        </div>
      </div>
      {related.length > 0 && (
        <section className="related">
          <p className="eyebrow">Also in {product.collection}</p>
          <div className="product-grid">
            {related.map((p) => (
              <Link key={p.slug} to={productPath(p)} className="product-card">
                <div className="product-card-top">
                  <h2>{p.name}</h2>
                </div>
                <img src={p.image} alt="" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
