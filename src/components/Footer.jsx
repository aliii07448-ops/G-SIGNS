import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const locations = [
  {
    title: "Headquarters",
    address:
      "Terras Velhas, s/n, Alcabideque\n3150-211 Condeixa-a-Velha, Portugal\ninfo@floema.pt\n+351 239 561 392\nCall to a national landline",
  },
  {
    title: "Production",
    address: "Rua do Valadinho nº12\nParque Industrial Armando Martins Tavares\n3150-194 Sebal, Portugal",
  },
  {
    title: "Floema Spain",
    address: "San Martin de Borines\n33583 Borines\nAsturias, España\ninfo@floema.es",
  },
];

const mainLinks = [
  ["Products", "/products"],
  ["About", "/about"],
  ["Sustainability", "/sustainability"],
  ["Journal", "/journal"],
];

const subLinks = [
  ["Careers", "https://floema.zohorecruit.eu/jobs/Recrutamento", true],
  ["Complaints Book", "https://www.livroreclamacoes.pt/inicio/", true],
  ["Privacy Policy", "/legal/privacy-policy", false],
  ["Terms and Conditions", "/legal/terms-and-conditions", false],
  ["General Terms of Sale", "/legal/general-terms-of-sale", false],
  ["Whistleblowing Channel", "/legal/whistleblowing-channel", false],
  ["Management System Policy", "/legal/management-system-policy", false],
  ["Cookie Policy", "/legal/cookie-policy", false],
];

function ExternalIcon() {
  return (
    <svg className="ext" width="10" height="10" viewBox="0 0 20 20" aria-hidden="true">
      <path
        d="M15.77 15.39 18 13.16 16.77 3.21 6.84 2 4.61 4.23l6.31.72c.58.07.91.19 1.13.41.29.29.26.68-.1 1.04L2 16.35 3.65 18l9.95-9.95c.36-.36.73-.41 1.04-.1.2.2.32.53.39 1.11l.74 6.33Z"
        fill="#241F21"
      />
    </svg>
  );
}

function FooterMark() {
  return (
    <svg className="footer-mark" viewBox="0 0 598 854" fill="none" aria-hidden="true">
      <path
        d="M583.303 0H0V843.954H139.707V315.042C139.707 277.626 185.281 258.95 211.898 285.354L436.454 508.111L525.2 420.077L302.46 199.058C275.843 172.655 294.67 127.446 332.388 127.446H583.367V0H583.303Z"
        fill="#241F21"
      />
      <path
        d="M307.352 795.664C307.352 828.508 280.865 854.01 246.717 854.01C212.569 854.01 186.082 828.444 186.082 795.664C186.082 762.885 212.569 737.576 246.717 737.576C280.865 737.576 307.352 763.143 307.352 795.664ZM198.806 795.664C198.806 822.197 219.775 842.74 246.782 842.74C273.788 842.74 294.498 822.197 294.498 795.664C294.498 769.132 273.788 748.846 246.782 748.846C219.775 748.846 198.806 769.132 198.806 795.664ZM259.376 799.915C257.364 800.688 256.325 801.911 256.325 803.908C256.325 805.131 257.104 806.677 257.818 807.9L271.971 826.962H256.844L239.446 802.684V826.962H226.073V764.56H249.573C262.427 764.56 271.776 772.545 271.776 783.622C271.776 791.414 266.972 797.403 259.376 799.915Z"
        fill="#241F21"
      />
    </svg>
  );
}

function progress(el, startAt, endAt) {
  const rect = el.getBoundingClientRect();
  const view = window.innerHeight;
  const start = startAt(rect, view);
  const end = endAt(rect, view);
  if (start === end) return 1;
  return Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const footerRef = useRef(null);

  useEffect(() => {
    const root = footerRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const parts = [
      [".top-row", "in-top", 0.98],
      [".locations-wrapper", "in-loc", 0.8],
      [".sitemap", "in-map", 0.8],
      [".copyrights", "in-copy", 1],
    ];
    if (reduce) {
      parts.forEach(([, name]) => root.classList.add(name));
      return;
    }
    root.classList.add("footer-motion");
    const check = () => {
      const view = window.innerHeight;
      parts.forEach(([sel, name, ratio]) => {
        if (root.classList.contains(name)) return;
        const el = root.querySelector(sel);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= view * ratio && rect.bottom >= 0) root.classList.add(name);
      });
    };
    check();
    window.addEventListener("scroll", check, { passive: true });

    const table = root.querySelector(".table-wire");
    const bike = root.querySelector(".bike-wire");
    const chair = root.querySelector(".chair-wire");
    const fountain = root.querySelector(".fountain-wire");
    const topRow = root.querySelector(".top-row");
    const locations = root.querySelector(".locations-wrapper");
    const sitemap = root.querySelector(".sitemap");
    let frame = 0;
    const drift = () => {
      frame = 0;
      if (table && topRow) {
        const p = progress(topRow, (r, v) => v, (r) => -r.height);
        table.style.transform = `translateX(${(1 - p) * -3}vw)`;
      }
      if (bike && locations) {
        const p = progress(locations, (r, v) => v, (r) => -r.height);
        bike.style.transform = `translateX(${(1 - p) * 2}vw)`;
      }
      if (chair && sitemap) {
        const p = progress(sitemap, (r, v) => v, (r, v) => v - r.height);
        chair.style.transform = `translateX(${-10 + p * 20}%)`;
      }
      if (fountain && sitemap) {
        const p = progress(sitemap, (r, v) => v, (r) => -r.height);
        fountain.style.transform = `translateX(${(1 - p) * 100}%)`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(drift);
    };
    drift();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <section className="signup">
        <h3>Made to last, designed to endure.</h3>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (email.includes("@") && agreed) setDone(true);
          }}
        >
          <p>
            <strong>Join our community</strong> Sign up for news, updates and more.
          </p>
          {done ? (
            <p className="thanks">You are on the list. Thank you.</p>
          ) : (
            <label className="email-pill">
              <span className="sr">Your email</span>
              <input
                required
                type="email"
                placeholder="Your email *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
          )}
          <label className="agree">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} required />
            <span>
              By submitting your email you agree to our <Link to="/legal/privacy-policy">Privacy Policy</Link>.
            </span>
          </label>
        </form>
      </section>

      <footer className="footer" ref={footerRef}>
        <div className="footer-row">
          <div className="logo-col">
            <FooterMark />
          </div>
          <div className="content-col">
            <div className="top-row">
              <img className="table-wire" src="/wireframes/table.svg" alt="" />
              <span className="line" />
            </div>
            <div className="locations-wrapper">
              <div className="locations">
                {locations.map((place, i) => (
                  <div className="location" style={{ "--i": i }} key={place.title}>
                    <h5>{place.title}</h5>
                    <p>{place.address}</p>
                  </div>
                ))}
              </div>
              <img className="bike-wire" src="/wireframes/bike-station.svg" alt="" />
              <span className="line" />
            </div>
            <div className="sitemap-copyrights">
              <div className="sitemap">
                <img className="chair-wire" src="/wireframes/chair.svg" alt="" />
                <div className="footer-links">
                  <div className="main-links">
                    {mainLinks.map(([label, to], i) => (
                      <Link key={to} to={to} style={{ "--i": i }}>
                        {label}
                      </Link>
                    ))}
                  </div>
                  <div className="sub-links">
                    {subLinks.map(([label, to, external], i) =>
                      external ? (
                        <a key={label} href={to} target="_blank" rel="noreferrer" style={{ "--i": i }}>
                          {label}
                          <ExternalIcon />
                        </a>
                      ) : (
                        <Link key={label} to={to} style={{ "--i": i }}>
                          {label}
                        </Link>
                      ),
                    )}
                  </div>
                </div>
                <img className="fountain-wire" src="/wireframes/waterfountain.svg" alt="" />
                <span className="line" />
              </div>
              <div className="copyrights">
                <div className="socials">
                  <a href="https://pt.linkedin.com/company/floema" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fillRule="evenodd"
                        d="M0 12C0 5.37 5.37 0 12 0s12 5.37 12 12-5.37 12-12 12S0 18.63 0 12Zm6.15-2.03V18h2.55V9.97H6.15ZM6 7.43C6 8.25 6.6 8.85 7.43 8.85S8.85 8.25 8.85 7.43 8.25 6 7.43 6C6.68 6 6 6.6 6 7.43ZM15.45 18h2.4v-4.95c0-2.48-1.5-3.3-2.93-3.3-1.27 0-2.17.83-2.4 1.35V9.97h-2.4V18h2.55v-4.28c0-1.12.75-1.72 1.5-1.72s1.28.38 1.28 1.65V18Z"
                        fill="#241F21"
                      />
                    </svg>
                  </a>
                  <a href="https://www.facebook.com/floemasinaletica/" target="_blank" rel="noreferrer" aria-label="Facebook">
                    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fillRule="evenodd"
                        d="M0 12C0 5.37 5.37 0 12 0s12 5.37 12 12-5.37 12-12 12S0 18.63 0 12Zm12-6c3.3 0 6 2.7 6 6 0 3-2.18 5.55-5.18 6v-4.28H14.3l.3-1.72h-1.65v-1.13c0-.45.23-.9.98-.9h.75V8.48s-.68-.15-1.35-.15c-1.35 0-2.25.83-2.25 2.33V12H9.53v1.73h1.5v4.2C8.18 17.48 6 15 6 12c0-3.3 2.7-6 6-6Z"
                        fill="#241F21"
                      />
                    </svg>
                  </a>
                  <a href="https://www.instagram.com/floema.madeforlife/" target="_blank" rel="noreferrer" aria-label="Instagram">
                    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 14.1A2.1 2.1 0 1 1 12 9.9a2.1 2.1 0 0 1 0 4.2Z" fill="#241F21" />
                      <path
                        fillRule="evenodd"
                        d="M14.55 6.9H9.45c-.6.08-.9.15-1.13.23-.3.07-.52.22-.75.45-.18.18-.26.35-.36.57-.03.06-.05.12-.06.17-.02.04-.04.07-.05.11-.08.21-.19.51-.19.9v5.1c.08.6.15.9.23 1.13.07.3.22.52.45.75.18.18.35.26.57.36.06.03.12.06.17.06.04.01.07.03.11.04.21.08.51.19 1.01.19h5.1c.6-.08.9-.15 1.13-.23.3-.07.52-.22.75-.45.18-.18.26-.36.36-.57.03-.06.06-.12.06-.17.01-.04.03-.07.04-.11.08-.21.19-.51.19-1.01V9.45c-.08-.6-.15-.9-.23-1.13-.07-.3-.22-.52-.45-.75-.18-.18-.36-.26-.57-.36-.06-.03-.12-.06-.17-.06-.04-.01-.07-.03-.11-.04-.21-.08-.51-.19-1.01-.19ZM12 8.78A3.23 3.23 0 1 0 12 15.22 3.23 3.23 0 0 0 12 8.78ZM16.05 8.7a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                        fill="#241F21"
                      />
                      <path
                        fillRule="evenodd"
                        d="M0 12C0 5.37 5.37 0 12 0s12 5.37 12 12-5.37 12-12 12S0 18.63 0 12Zm9.45-6.23h5.1c.68.08 1.13.15 1.5.3.45.23.75.38 1.13.75.37.38.6.75.75 1.13.15.37.3.82.3 1.5v5.1c-.08.68-.15 1.13-.3 1.5-.23.45-.38.75-.75 1.13-.38.37-.75.6-1.13.75-.37.15-.82.3-1.5.3h-5.1c-.68-.08-1.13-.15-1.5-.3-.45-.23-.75-.38-1.13-.75-.37-.38-.6-.75-.75-1.13-.15-.37-.3-.82-.3-1.5v-5.1c.08-.68.15-1.13.3-1.5.23-.45.38-.75.75-1.13.38-.37.75-.6 1.13-.75.37-.15.82-.3 1.5-.3Z"
                        fill="#241F21"
                      />
                    </svg>
                  </a>
                </div>
                <a className="buro" href="https://burocratik.com/" target="_blank" rel="noreferrer">
                  Made by Büro
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="sponsors-row">
          <div className="distinctions">
            <img src="/badges/pme.svg" alt="PME Líder '25" />
            <img src="/badges/cotec.svg" alt="Inovadora COTEC 2026" />
          </div>
          <div className="sponsors">
            <img src="/badges/compete.svg" alt="COMPETE 2030" />
            <img src="/badges/centro.svg" alt="CENTRO 2030" />
            <img src="/badges/prr.svg" alt="PRR" />
          </div>
        </div>
      </footer>
    </>
  );
}
