import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const projects = [
  {
    tag: "Mediji",
    title: "Večernji list",
    text: "Snimanje anketa po Mostaru, rad na terenu i fotografije s Međunarodnog gospodarskog sajma objavljene na naslovnici.",
    img: "/assets/vecernji-front.jpeg",
  },
  {
    tag: "Film",
    title: "Studentski filmsko-gramski klub",
    text: "Rad s kamerom, produkcija sadržaja i vođenje društvenih mreža kluba kroz 2025. godinu.",
    img: "/assets/film-article.jpg",
  },
  {
    tag: "Event",
    title: "Mostarski sajam",
    text: "Press pokrivanje, fotografiranje i kreiranje vizualnog materijala za događaje velikog formata.",
    img: "/assets/fair-croatia.jpeg",
  },
];

const skills = [
  "Video produkcija",
  "Montaža i obrada materijala",
  "Digitalni marketing",
  "Društvene mreže",
  "Fotografska produkcija",
  "Vizualna komunikacija",
  "Suradnja s medijima",
  "Programske vještine",
];

function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.18 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

function App() {
  useReveal();

  return (
    <main>
      <nav className="nav" aria-label="Glavna navigacija">
        <a className="mark" href="#top">
          Karlo
        </a>
        <div className="navLinks">
          <a href="#rad">Rad</a>
          <a href="#iskustvo">Iskustvo</a>
          <a href="#kontakt">Kontakt</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="heroMedia" aria-hidden="true">
          <img src="/assets/karlo-camera.png" alt="" />
          <div className="scanline" />
        </div>
        <div className="heroContent">
          <p className="kicker">N°001 / Portfolio</p>
          <h1>Karlo Mihaljević</h1>
          <p className="lead">
            Video produkcija i digitalni marketing za brendove, medije, evente i
            sadržaj koji mora izgledati ozbiljno već u prvom kadru.
          </p>
          <div className="heroActions">
            <a className="button primary" href="#rad">
              Pogledaj rad
            </a>
            <a className="button ghost" href="#kontakt">
              Kontakt
            </a>
          </div>
        </div>
        <div className="heroStats" data-reveal>
          <span>2025 - danas</span>
          <span>Mostar / Široki Brijeg</span>
          <span>Video / Foto / Social</span>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div>
          {[...Array(2)].flatMap((_, cycle) =>
            [
              "Video produkcija",
              "Digitalni marketing",
              "Terensko snimanje",
              "Brend suradnje",
              "Media coverage",
            ].map((item) => <span key={`${cycle}-${item}`}>{item}</span>),
          )}
        </div>
      </div>

      <section className="intro section" data-reveal>
        <div className="sectionLabel">n.002 / Što radi</div>
        <h2>
          Od svakodnevne montaže vlogova do snimanja konferencija i novinskih
          naslovnica.
        </h2>
        <p>
          Spajam produkciju, ritam društvenih mreža i praktičan rad s
          klijentima. Organiziram rezervacije, vodim komunikaciju, snimam na
          terenu i isporučujem obrađen materijal brzo, uredno i spremno za
          objavu.
        </p>
      </section>

      <section className="work section" id="rad">
        <div className="sectionLabel" data-reveal>
          n.003 / Rad
        </div>
        <div className="projectGrid">
          {projects.map((project, index) => (
            <article
              className="projectCard"
              data-reveal
              key={project.title}
              style={{ "--delay": `${index * 90}ms` }}
            >
              <img src={project.img} alt={project.title} />
              <div>
                <span>{project.tag}</span>
                <h3>{project.title}</h3>
                <p>{project.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="proofRail" data-reveal>
          <img
            src="/assets/press-badges.jpeg"
            alt="Press akreditacije za projekte"
          />
          <img
            src="/assets/mastermind.jpeg"
            alt="Zahvalnica za hvti Mastermind 2.0"
          />
          <div>
            <span>PROJEKTI</span>
            <h3>
              Akreditacije, zahvalnice i objave koje potvrđuju rad izvan ekrana.
            </h3>
          </div>
        </div>
      </section>

      <section className="experience section" id="iskustvo">
        <div className="sectionLabel" data-reveal>
          n.004 / Iskustvo
        </div>
        <div className="timeline">
          <article data-reveal>
            <span>Prosinac 2025 - danas</span>
            <h2>Video produkcija i digitalni marketing</h2>
            <ul>
              <li>
                Svakodnevna obrada vlogova u sklopu “Vlogmasa” za influensericu.
              </li>
              <li>
                Vođenje Instagram stranice za fotografiranje, rezervacije i
                komunikaciju s klijentima.
              </li>
              <li>
                Suradnja s Večernjim listom kroz ankete, terenski rad i stalno
                usavršavanje.
              </li>
              <li>
                Promo suradnje za firme i brendove te poziv Grada Širokog
                Brijega za kreiranje sadržaja.
              </li>
              <li>
                Snimanje konferencije u trajanju od 6 sati s isporukom obrađenog
                materijala istog dana.
              </li>
            </ul>
          </article>
          <article data-reveal>
            <span>2025 - danas</span>
            <h2>Studentski filmsko-gramski klub</h2>
            <ul>
              <li>Rad s kamerom i produkcijom sadržaja.</li>
              <li>Vođenje i održavanje društvenih mreža kluba.</li>
            </ul>
          </article>
          <article data-reveal>
            <span>Obrazovanje</span>
            <h2>Sveučilište - Informatika</h2>
            <ul>
              <li>Student druge godine informatike.</li>
              <li>Poznavanje i korištenje programskih jezika.</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="skills section" data-reveal>
        <div className="sectionLabel">n.005 / Vještine</div>
        <div className="skillWall">
          {skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="contact section" id="kontakt" data-reveal>
        <div>
          <div className="sectionLabel">n.006 / Kontakt</div>
          <h2>Spreman za snimanje, montažu i sadržaj koji radi na ekranu.</h2>
        </div>
        <a className="button primary" href="mailto:karlo@example.com">
          Pošalji upit
        </a>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
