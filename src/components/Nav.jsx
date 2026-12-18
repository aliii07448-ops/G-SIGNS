import { useEffect, useMemo, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import Logo from "./Logo";
import { SearchIcon } from "./Icons";
import { productPath, products } from "../data";

const links = [
  { to: "/products", label: "Products" },
  { to: "/about", label: "About" },
  { to: "/sustainability", label: "Sustainability" },
  { to: "/journal", label: "Journal" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState("");
  const [lang, setLang] = useState("EN");
  const [langOpen, setLangOpen] = useState(false);
  const [tone, setTone] = useState("dark");
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    const read = () => {
      const band = document.querySelector(".nav")?.offsetHeight || 86;
      let next = "dark";
      document.querySelectorAll("[data-logo-theme]").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top + 1 <= 0 && rect.bottom - 1 > band) next = el.dataset.logoTheme;
      });
      setTone((prev) => (prev === next ? prev : next));
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("lock", search || open);
    return () => document.body.classList.remove("lock");
  }, [search, open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 6);
    return products.filter((p) =>
      `${p.name} ${p.collection} ${p.kind}`.toLowerCase().includes(q)
    );
  }, [query]);

  function go(path) {
    setSearch(false);
    setOpen(false);
    setQuery("");
    navigate(path);
  }

  return (
    <>
      <header className="nav">
        <div className="nav-left">
          <Link to="/" className={`logo-link ${tone}`} aria-label="Floema home" onClick={() => setOpen(false)}>
            <Logo />
          </Link>
          <span className="nav-rule" />
          <button className="icon-btn" aria-label="Search" onClick={() => setSearch(true)}>
            <SearchIcon />
          </button>
        </div>

        <nav className="nav-pills">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => `pill${isActive ? " on" : ""}`}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="lang">
          <button className="lang-btn" onClick={() => setLangOpen((v) => !v)} aria-expanded={langOpen}>
            {lang} <span>▾</span>
          </button>
          {langOpen && (
            <ul className="lang-menu">
              {["EN", "PT", "ES"].map((code) => (
                <li key={code}>
                  <button
                    onClick={() => {
                      setLang(code);
                      setLangOpen(false);
                    }}
                  >
                    {code}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <button className="menu-btn" aria-label="Menu" onClick={() => setOpen((v) => !v)}>
          <span />
          <span />
        </button>
      </header>

      {open && (
        <div className="mobile-menu">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </div>
      )}

      {search && (
        <div className="search-layer" role="dialog" aria-label="Search">
          <div className="search-top">
            <Logo />
            <button className="text-btn" onClick={() => setSearch(false)}>
              Close
            </button>
          </div>
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, collections, places"
            aria-label="Search"
          />
          <ul className="search-results">
            {results.length === 0 && <li className="muted">No matches in the catalogue.</li>}
            {results.map((p) => (
              <li key={p.slug}>
                <button onClick={() => go(productPath(p))}>
                  <img src={p.image} alt="" />
                  <span>
                    <strong>{p.name}</strong>
                    <em>
                      {p.collection} · {p.kind}
                    </em>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
