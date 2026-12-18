import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { articles, collections, img, productPath, products } from "../data";
import { Mark } from "../components/Icons";
import HeroField from "../components/HeroField";
import CollectionShadows from "../components/CollectionShadows";
import { useTitle } from "../components/Layout";

export default function Home() {
  useTitle("");

  const featured = [
    products.find((p) => p.slug === "byside-bench-plaza"),
    products.find((p) => p.slug === "palmer-tee-sign"),
  ];

  return (
    <div className="home">
      <section className="hero" data-logo-theme="dark">
        <HeroField />
        <h1>
          Spaces for people, made
          <br />
          for life.
        </h1>
      </section>

      <Stories />

      <Manifesto />

      <section className="additions" data-logo-theme="dark">
        <p className="eyebrow">Recent Additions ↓</p>
        <div className="addition-grid">
          {featured.map((p) => (
            <Link key={p.slug} to={productPath(p)} className="addition">
              <div className="addition-meta">
                <span className="chip" style={{ background: tone(p.collection) }}>
                  <Mark name={p.collection} size={14} /> {p.collection}
                </span>
                <h3>{p.name}</h3>
              </div>
              <img src={p.image} alt={p.name} />
              {p.colors && (
                <div className="swatches">
                  <span>Colors</span>
                  {p.colors.map((c) => (
                    <i key={c} style={{ background: c }} />
                  ))}
                  <em>+4</em>
                </div>
              )}
            </Link>
          ))}
        </div>
      </section>

      <section className="type-collections" data-logo-theme="dark">
        <CollectionShadows />
        <p className="eyebrow center">The Collections</p>
        <ul>
          {collections.map((c, i) => (
            <CollectionRow key={c.id} collection={c} index={i} />
          ))}
        </ul>
      </section>

      <section className="belief" data-logo-theme="fluor">
        <div className="belief-person">
          <img
            src={img("b03cb1f60340ee5686e8e5e52acaa7388abafc13-1334x2000.jpg")}
            alt="Fernando Pinto, Managing Partner"
          />
          <div>
            <h3>Fernando Pinto</h3>
            <p>Managing Partner</p>
          </div>
        </div>
        <div className="belief-bio">
          <p>
            Floema® produces sustainable signage and equipment and offers durable, low maintenance
            solutions that integrate perfectly into the landscape, based on ecological raw materials.
          </p>
          <p>
            Our products are an important resource to enhance the heritage, urban environment,
            landscape and culture of any region.
          </p>
        </div>
        <figure>
          <img
            src={img("f4f6a9547e8e40bd32975ab1052e2c7428226353-1328x1386.jpg")}
            alt="Berlengas Island, Portugal"
          />
          <figcaption>
            Berlengas
            <br />
            Island, Portugal
          </figcaption>
        </figure>
        <blockquote>
          “We think outdoor furniture should look and feel good while doing good for our planet”
        </blockquote>
      </section>

      <Process />
    </div>
  );
}

const MANIFESTO =
  "Going beyond the expected is our calling. True sustainability demands creativity to be aligned with strict principles and answer to the highest standards. It keeps us on a journey of innovation, meticulously crafting each project to keep the environment on our side.";

function Manifesto() {
  const ref = useRef(null);
  const titleRef = useRef(null);
  const [lines, setLines] = useState(null);
  const [shown, setShown] = useState(false);

  useLayoutEffect(() => {
    const el = titleRef.current;
    if (!el) return;
    const measure = () => {
      const probe = document.createElement("div");
      const cs = getComputedStyle(el);
      probe.style.cssText = [
        "position:absolute",
        "visibility:hidden",
        "left:0",
        "top:0",
        `width:${el.clientWidth}px`,
        `font-family:${cs.fontFamily}`,
        `font-size:${cs.fontSize}`,
        `font-weight:${cs.fontWeight}`,
        `letter-spacing:${cs.letterSpacing}`,
        `line-height:${cs.lineHeight}`,
        "font-kerning:none",
      ].join(";");
      probe.style.fontVariationSettings = cs.fontVariationSettings;
      const spacer = document.createElement("span");
      const live = el.querySelector(".spacer");
      if (live) {
        const liveStyle = getComputedStyle(live);
        spacer.style.display = "inline-block";
        spacer.style.width = liveStyle.width;
      }
      probe.appendChild(spacer);
      const words = MANIFESTO.split(" ");
      const nodes = words.map((word, i) => {
        const node = document.createElement("div");
        node.style.display = "inline-block";
        node.textContent = word;
        probe.appendChild(node);
        if (i < words.length - 1) probe.appendChild(document.createTextNode(" "));
        return node;
      });
      document.body.appendChild(probe);
      const groups = ["\u0000"];
      let currentTop = nodes[0]?.offsetTop ?? 0;
      nodes.forEach((node) => {
        const top = node.offsetTop;
        if (Math.abs(top - currentTop) > 8) {
          groups.push("");
          currentTop = top;
        }
        const body = groups[groups.length - 1].replace("\u0000", "");
        groups[groups.length - 1] += `${body ? " " : ""}${node.textContent}`;
      });
      probe.remove();
      const next = groups;
      setLines((prev) =>
        prev && prev.length === next.length && prev.every((line, i) => line === next[i]) ? prev : next,
      );
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !lines) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const check = () => {
      if (el.getBoundingClientRect().top <= window.innerHeight * 0.7) {
        setShown(true);
        window.removeEventListener("scroll", check);
      }
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [lines]);

  return (
    <section className={shown ? "manifesto in" : "manifesto"} data-logo-theme="dark" ref={ref}>
      <div className="manifesto-col main">
        <span className="manifesto-line" />
        <div className="tagline-image">
          <h4 className="manifesto-kicker">Floema® Est. 2007</h4>
          <div className="manifesto-photo">
            <span className="wipe" />
            <img
              src={img("b0b035e38fdba791021c56bb46ef95bd1b9468ae-364x504.jpg")}
              alt="CNC milling a groove into dark timber"
            />
          </div>
        </div>
        <h2 className="manifesto-title" ref={titleRef}>
          {lines
            ? lines.map((line, i) => (
                <span className="line" style={{ "--i": i }} key={i}>
                  <span>
                    {line.startsWith("\u0000") && <span className="spacer" />}
                    {line.replace("\u0000", "")}
                  </span>
                </span>
              ))
            : (
                <>
                  <span className="spacer" />
                  {MANIFESTO}
                </>
              )}
        </h2>
      </div>
      <div className="manifesto-col side">
        <span className="manifesto-line" />
        <div className="manifesto-side">
          <p className="manifesto-kicker news-label">Recent News ↓</p>
          <div className="news-cards">
            {articles.slice(0, 2).map((article, i) => (
              <Link key={article.slug} to={`/journal/${article.slug}`} className="news-card" style={{ "--i": i }}>
                <span className="news-photo">
                  <img src={article.image} alt="" />
                </span>
                <h3>{article.title}</h3>
                {/\d/.test(article.date) && (
                  <p className="date">
                    <span>{article.date}</span>
                    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M6.268 2.16H7.803L10.8 6.007 7.803 9.84H6.268L8.194 7.42c.173-.224.246-.378.246-.532 0-.196-.145-.321-.391-.321H1.2V5.434h6.849c.246 0 .391-.112.391-.322 0-.14-.072-.294-.246-.518L6.268 2.16Z" fill="#241F21" />
                    </svg>
                  </p>
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const processSteps = [
  {
    title: "We design",
    text: "Our products are designed to guarantee functionality and viability",
    image: img("4c1a919b5e7601c1bf188b28c2cdf4aef3d228f2-1054x600.jpg"),
  },
  {
    title: "We build",
    text: "Ensuring the technical and aesthetic aspects stay unaltered",
    image: img("fb095c31eb4ea6ce292e009ff8fd64ca958c8856-1054x600.jpg"),
  },
  {
    title: "We implement",
    text: "Every solution is crafted to endure, with minimal environmental impact",
    image: img("6c9ebc51108f425c4888cf320e2698cf7a713f38-1054x600.jpg"),
  },
];

function Process() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const check = () => {
      if (el.getBoundingClientRect().top <= window.innerHeight * 0.7) {
        setShown(true);
        window.removeEventListener("scroll", check);
      }
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  return (
    <section className={shown ? "process in" : "process"} data-logo-theme="dark" ref={ref}>
      {processSteps.map((step, i) => (
        <article
          key={step.title}
          className="process-card"
          style={{
            "--shift": `${40 * (i + 1)}%`,
            "--rise": `${0.5 + i * 0.05}s`,
            "--wipe": `${1 + i * 0.1}s`,
            "--photo": `${1.1 + i * 0.1}s`,
          }}
        >
          <div className="process-frame">
            <span className="process-wipe" />
            <img src={step.image} alt={step.title} />
          </div>
          <div className="process-copy">
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

function clamp01(value) {
  return Math.min(1, Math.max(0, value));
}

function slideMotion(progress, index, count) {
  if (count <= 1) return { reveal: 0, scale: 1, y: 0 };
  const step = 1 / (count - 1);
  const center = step * index;
  const start = Math.max(0, step * (index - 1 - 0.15));
  const end = Math.min(1, step * (index + 0.15));
  const revealT = clamp01((progress - start) / (end - start || 1));
  const from = index === 0 ? 0 : center - step;
  const to = center + step;
  const drift = clamp01((progress - from) / (to - from || 1));
  return {
    reveal: index === 0 ? 0 : 100 - revealT * 100,
    scale: 1 + 0.03 * drift,
    y: -180 * drift,
  };
}

function tone(id) {
  return collections.find((c) => c.id === id)?.tone || "#eee";
}

const collectionOrder = [
  ["mark", "name", "img", "count"],
  ["mark", "img", "word"],
  ["mark", "word", "img"],
  ["img", "mark", "word"],
  ["mark", "name", "img", "count"],
];

function CollectionRow({ collection, index }) {
  const row = useRef(null);
  const [shown, setShown] = useState(false);
  const [hot, setHot] = useState(false);
  const [frame, setFrame] = useState(0);
  const frames = collection.frames || [collection.thumb];

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setShown(true);
      },
      { threshold: 0.55 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!hot || frames.length < 2) return;
    let tick;
    const order = frames.map((_, i) => i).slice(1);
    let step = 0;
    const wait = setTimeout(() => {
      setFrame(order[0]);
      tick = setInterval(() => {
        step = (step + 1) % order.length;
        setFrame(order[step]);
      }, 156);
    }, 200);
    return () => {
      clearTimeout(wait);
      clearInterval(tick);
    };
  }, [hot, frames.length]);

  useEffect(() => {
    if (!hot) setFrame(0);
  }, [hot]);

  return (
    <li
      ref={row}
      className={shown ? "type-row in" : "type-row"}
      onMouseEnter={() => setHot(true)}
      onMouseLeave={() => setHot(false)}
    >
      <Link to={`/products?collection=${collection.id}`}>
        <CollectionLine collection={collection} index={index} frame={frame} />
      </Link>
    </li>
  );
}

function CollectionLine({ collection, index, frame }) {
  const count = `(${String(collection.count).padStart(2, "0")})`;
  const frames = collection.frames || [collection.thumb];
  const bits = {
    mark: <Mark key="mark" name={collection.id} size={36} />,
    name: <span key="name">{collection.id}</span>,
    count: <em key="count">{count}</em>,
    img: (
      <span key="img" className={index === 1 ? "stack -nature" : index === 4 ? "stack -details" : "stack"}>
        {frames.map((src, i) => (
          <img key={src} src={src} alt="" className={i === frame ? "show" : ""} />
        ))}
      </span>
    ),
    word: (
      <span key="word" className="word">
        {collection.id}
        <em>{count}</em>
      </span>
    ),
  };
  return collectionOrder[index].map((key) => bits[key]);
}

function Stories() {
  const ref = useRef(null);
  const barRef = useRef(null);
  const indexRef = useRef(null);
  const slidesRef = useRef([]);
  const copiesRef = useRef([]);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const count = collections.length;
    const step = 1 / (count - 1);
    let frame = 0;
    let wait = 0;
    let current = 0;

    const read = () => {
      const total = root.offsetHeight - window.innerHeight;
      const passed = -root.getBoundingClientRect().top;
      return clamp01(total > 0 ? passed / total : 0);
    };

    const paint = (progress) => {
      if (barRef.current) barRef.current.style.width = `${progress * 100}%`;
      slidesRef.current.forEach((slide, i) => {
        if (!slide) return;
        const motion = slideMotion(progress, i, count);
        slide.style.setProperty("--reveal", `${motion.reveal}%`);
        const media = slide.querySelector(".story-media");
        if (media) media.style.transform = `translate3d(0, ${motion.y}px, 0) scale(${motion.scale})`;
      });
    };

    const settle = (index) => {
      copiesRef.current.forEach((copy, i) => copy?.classList.toggle("is-active", i === index));
      root.querySelectorAll(".catalogue").forEach((card) => {
        card.classList.toggle("in", Boolean(collections[index].catalogue) && card.dataset.id === collections[index].id);
      });
      const indexEl = indexRef.current;
      if (indexEl) {
        indexEl.classList.remove("in", "settled");
        void indexEl.offsetWidth;
        indexEl.textContent = collections[index].index;
        indexEl.classList.add("in");
      }
    };

    const apply = () => {
      frame = 0;
      const progress = read();
      paint(progress);
      const index = Math.min(count - 1, Math.max(0, Math.round(progress / step)));
      if (index === current) return;
      current = index;
      clearTimeout(wait);
      copiesRef.current.forEach((copy) => copy?.classList.remove("is-active", "settled"));
      root.querySelectorAll(".catalogue").forEach((card) => card.classList.remove("in"));
      wait = window.setTimeout(() => {
        if (Math.round(read() / step) !== index) return;
        settle(index);
      }, 250);
    };

    apply();
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      clearTimeout(wait);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="stories" data-logo-theme="light" ref={ref}>
      <div className="stories-sticky">
        <div className="story-track">
          {collections.map((c, i) => (
            <div
              key={c.id}
              className="story-slide"
              ref={(node) => {
                slidesRef.current[i] = node;
              }}
              style={{ "--reveal": i === 0 ? "0%" : "100%" }}
            >
              <div className="story-clip">
                <div className="story-media">
                  <img src={c.image} alt="" />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="story-shade" />
        <div className="story-ui">
          <div className="story-rule">
            <span className="story-index in settled" ref={indexRef}>
              {collections[0].index}
            </span>
            <i>
              <b ref={barRef} />
            </i>
          </div>
          <p className="made">Made to Last</p>
          {collections.map((slide, i) => (
            <div
              key={slide.id}
              className={i === 0 ? "story-copy is-active settled" : "story-copy"}
              ref={(node) => {
                copiesRef.current[i] = node;
              }}
            >
              <span className="chip light" style={{ background: slide.tone, color: slide.ink }}>
                <Mark name={slide.id} size={14} /> {slide.id}
              </span>
              <h2>
                {slide.title.split(" ").map((word, wordIndex) => (
                  <span className="story-word" style={{ "--i": wordIndex }} key={wordIndex}>
                    {word}
                  </span>
                ))}
              </h2>
              <Link className="story-cta" to={`/products?collection=${slide.id}`}>
                <span className="ico">
                  <Mark name={slide.id} size={16} />
                </span>
                See {slide.id} Products
              </Link>
            </div>
          ))}
          {collections
            .filter((slide) => slide.catalogue)
            .map((slide, i) => (
              <a
                key={slide.id}
                className={i === 0 ? "catalogue in" : "catalogue"}
                data-id={slide.id}
                href={slide.catalogue.pdf}
                target="_blank"
                rel="noreferrer"
              >
                <div>
                  <strong>{slide.catalogue.name}</strong>
                  <span>Download Now ↓</span>
                </div>
                <img src={slide.catalogue.cover} alt="" />
              </a>
            ))}
          <p className="scroll-hint">
            Scroll to Explore <span>↓</span>
          </p>
        </div>
      </div>
    </section>
  );
}
