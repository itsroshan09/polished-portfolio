import { useEffect, useState, useRef, StrictMode, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import {
  ArrowUpRight,
  ArrowUp,
  ArrowDown,
  Menu,
  X,
  Copy,
  Check,
  FileText,
  MapPin,
  GitBranch,
  ChevronRight,
  ChevronLeft,
  Layers,
  Database,
  Monitor,
  Server,
  Terminal,
  GraduationCap,
  Medal,
  Mail,
  ExternalLink,
  Pause,
  Play,
  Expand,
} from "lucide-react";
import { FaGithub, FaLinkedinIn, FaJava } from "react-icons/fa";
import {
  SiSpringboot,
  SiPostgresql,
  SiReact,
  SiDocker,
  SiTypescript,
  SiGit,
  SiPython,
  SiMysql,
  SiApachemaven,
} from "react-icons/si";
import portrait from "./media/portrait.webp";
import resume from "./media/resume.pdf";
import report from "./media/dbverse.png";
import devops from "./media/devops.webp";
import disaster from "./media/disaster.png";
import outline from "./outline";
import days from "./contributions.json";
import "./style.css";

const github = "https://github.com/itsroshan09",
  linkedin = "https://www.linkedin.com/in/roshan-patil-dev/",
  email = "patilroshankishor@gmail.com";
const tech = [
  ["Java", FaJava],
  ["Spring Boot", SiSpringboot],
  ["PostgreSQL", SiPostgresql],
  ["React", SiReact],
  ["Docker", SiDocker],
  ["TypeScript", SiTypescript],
  ["Git", SiGit],
  ["Python", SiPython],
  ["MySQL", SiMysql],
  ["Maven", SiApachemaven],
] as const;
const nav = [
  ["About", "about"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Awards", "awards"],
  ["Contact", "contact"],
];
function Socials() {
  return (
    <div className="socials flex gap-3">
      <a aria-label="GitHub" href={github}>
        <FaGithub />
      </a>
      <a aria-label="LinkedIn" href={linkedin}>
        <FaLinkedinIn />
      </a>
      <a aria-label="Email" href={"mailto:" + email}>
        <Mail size={19} />
      </a>
    </div>
  );
}
function Hero() {
  const [open, set] = useState(false),
    [paused, pause] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") set(false);
    };
    document.addEventListener("keydown", onKey);
    if (reduced) return () => document.removeEventListener("keydown", onKey);
    const ctx = gsap.context(() => {
      gsap.from(".headshot", {
        opacity: 0,
        y: 26,
        duration: 0.85,
        ease: "power3.out",
      });
      gsap.from(".fill", {
        clipPath: "inset(100% 0 0)",
        duration: 1.05,
        ease: "power3.inOut",
      });
      gsap.from(".intro,.role,.float", {
        opacity: 0,
        y: 14,
        stagger: 0.065,
        duration: 0.65,
      });
    });
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      gsap.to(".glow", {
        x: e.clientX,
        y: e.clientY,
        duration: 0.6,
        overwrite: true,
      });
      gsap.to(".orbit", {
        x: (e.clientX / innerWidth - 0.5) * 20,
        y: (e.clientY / innerHeight - 0.5) * 18,
        duration: 0.8,
        overwrite: true,
      });
    };
    window.addEventListener("pointermove", move);
    return () => {
      ctx.revert();
      window.removeEventListener("pointermove", move);
      document.removeEventListener("keydown", onKey);
    };
  }, [reduced]);
  return (
    <>
      <div className="glow" />
      <header
        id="home"
        onClick={(e) => {
          if (!(e.target as Element).closest("button")) set(false);
        }}
      >
        <nav className="wrap flex justify-between items-center">
          <a className="brand" href="#home">
            <span>
              R<span>.</span>
            </span>
            Roshan Patil
          </a>
          <div id="nav" className={open ? "open" : ""}>
            {nav.map(([t, id]) => (
              <a key={id} href={"#" + id}>
                {t}
              </a>
            ))}
          </div>
          <a
            className="btn outlineBtn"
            href={resume}
            download="Roshan_Patil_Software_Engineer.pdf"
          >
            <FileText size={16} />
            Résumé
            <ArrowUpRight size={16} />
          </a>
          <button
            className="toggle"
            aria-label="Menu"
            aria-controls="nav"
            aria-expanded={open}
            onClick={() => set(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </nav>
        <div className="stage wrap">
          <div className="orbit" aria-hidden="true">
            <div className="sun" />
            {[0, 1, 2, 3].map((n) => {
              const Icon = tech[n][1];
              return (
                <div key={n} className={"float f" + n}>
                  <Icon />
                </div>
              );
            })}
          </div>
          <svg
            className="headshot"
            viewBox="0 0 500 500"
            role="img"
            aria-label="Roshan Kishor Patil"
          >
            <clipPath id="face">
              <path d={outline} />
            </clipPath>
            <image
              href={portrait}
              width="500"
              height="500"
              clipPath="url(#face)"
            />
          </svg>
          <div className="role">
            <span className="status">
              <i />
              Open to work
            </span>
            <h2>
              Java Backend <br />
              &amp; Full-Stack
              <br />
              <em>Developer.</em>
            </h2>
            <p className="location">
              <MapPin size={16} /> Pune, India
            </p>
          </div>
          <div className="intro">
            <p>
              Hi, I’m <strong>Roshan Patil.</strong> I build tools for
              developers, from database version control to incident management.
            </p>
            <a className="btn primary" href="#projects">
              Explore my work <ArrowDown size={18} />
            </a>
            <Socials />
          </div>
          <h1 aria-label="Roshan Patil">
            <span aria-hidden="true">Roshan</span>
            <span aria-hidden="true" className="fill">
              Roshan
            </span>
          </h1>
        </div>
      </header>
      <div className="ribbon">
        <div className={"flow " + (paused ? "paused" : "")}>
          {[0, 1].map((k) => (
            <div key={k} aria-hidden={k === 1}>
              {tech.map(([name, I]) => (
                <span key={name}>
                  <I />
                  {name}
                </span>
              ))}
            </div>
          ))}
        </div>
        <button
          aria-label={paused ? "Play skills" : "Pause skills"}
          onClick={() => pause(!paused)}
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      </div>
    </>
  );
}
function Section({
  id,
  label,
  title,
  accent,
  children,
}: {
  id: string;
  label: string;
  title: string;
  accent: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="wrap">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px 65px 0px" }}
        transition={{ duration: 0.55 }}
      >
        <small>{label}</small>
        <h2>
          {title} <em>{accent}</em>
        </h2>
      </motion.div>
      {children}
    </section>
  );
}
function Count({ n }: { n: number }) {
  const ref = useRef<HTMLSpanElement>(null),
    reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current!;
    if (reduced) return;
    let tween: gsap.core.Tween | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        const v = { n: 0 };
        tween = gsap.to(v, {
          n,
          duration: 1.1,
          onUpdate: () => {
            el.textContent = v.n.toFixed(n % 1 ? 2 : 0);
          },
        });
      }
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      tween?.kill();
    };
  }, [n, reduced]);
  return <span ref={ref}>{n}</span>;
}
function About() {
  return (
    <Section id="about" label="01 / About me" title="Behind the" accent="code.">
      <div className="bento">
        <article className="bio">
          <h3>Can we recover one row without undoing everyone else’s work?</h3>
          <p>
            That question led my team to build DBVerse. I worked on merging
            database branches and comparing records even after the table schema
            changes.
          </p>
          <p>
            I’m Roshan Kishor Patil, a final-year Computer Engineering student
            at MMIT Pune. I’m looking for a Java backend or full-stack role.
          </p>
          <a href="#contact">
            Get in touch <ArrowUpRight />
          </a>
        </article>
        <article className="mini">
          <Server />
          <div>
            <h3>Backend engineering</h3>
            <p>Java 21, Spring Boot, REST APIs and PostgreSQL</p>
          </div>
        </article>
        <article className="mini">
          <Layers />
          <div>
            <h3>Full-stack delivery</h3>
            <p>React, TypeScript, automated testing and Docker</p>
          </div>
        </article>
      </div>
      <div className="stats">
        {(
          [
            [9.28, "", "Current CGPA / 10"],
            [835, "", "DBVerse tests passed"],
            [100, "K", "Rows benchmarked"],
            [3, "", "DBVerse applications"],
          ] as const
        ).map(([v, s, l]) => (
          <div key={l}>
            <strong>
              <Count n={v} />
              {s}
            </strong>
            {l}
          </div>
        ))}
      </div>
    </Section>
  );
}
const projects = [
  {
    name: "DBVerse",
    label: "Database version control",
    description:
      "Branch, compare and recover PostgreSQL data. I implemented three-way merges, column-level conflict detection and schema-aware history for our team’s database versioning tool.",
    tags: ["Java 21", "JDBC", "PostgreSQL", "Picocli"],
    details:
      "On a synthetic workload of 100,000 rows, the median SQL time for listing reviews fell from 14.22 ms to 5.62 ms. Our December 26, 2026 report covers 737 CLI, 48 server and 50 Studio tests.",
    image: report,
    alt: "DBVerse engineering metrics report, December 26, 2026",
    layers: [
      ["CLI", "Picocli parses commands to compare, merge and recover records."],
      [
        "History engine",
        "The engine compares a common ancestor with both branches, then checks for changes to the same column.",
      ],
      [
        "PostgreSQL",
        "JDBC applies validated changes in a transaction so incomplete writes can roll back.",
      ],
    ],
  },
  {
    name: "DevOpsHub",
    label: "Incident management",
    description:
      "I built a Spring Boot API and a React dashboard for reporting, assigning and resolving incidents. Each investigation keeps a history of status changes and team updates.",
    tags: ["Spring Boot", "JWT", "React", "Flyway"],
    details:
      "Admins, responders and viewers have different permissions. A new sign-in replaces the previous active session. The project README reports 81 targeted backend tests and 22 frontend tests passed.",
    image: devops,
    alt: "DevOpsHub sign-in screen",
    layers: [
      [
        "Dashboard",
        "React and TypeScript display services, incidents and investigation updates.",
      ],
      [
        "REST API",
        "Spring Security checks the session and role before an incident can be assigned or updated.",
      ],
      [
        "PostgreSQL",
        "JPA stores incident history. Flyway manages database migrations.",
      ],
    ],
  },
];
type View = { src: string; title: string };
function Example({ index }: { index: number }) {
  const [step, set] = useState(0);
  const states = index
    ? ["Reported", "Assigned", "Resolved"]
    : ["Compare", "Merge", "Restore"];
  return (
    <div className={"example ex" + index}>
      <div className="console">
        <div className="bar">
          <i />
          <i />
          <i />
          <span>
            {index ? "DevOpsHub / Incidents" : "DBVerse / public.students"}
          </span>
        </div>
        {index ? (
          <div className="sample">
            <label>
              INC-042<span>{states[step]}</span>
            </label>
            <h4>Checkout API timeout</h4>
            <p>
              {
                [
                  "New report · Unassigned",
                  "Assigned to API responder",
                  "Connection pool restored",
                ][step]
              }
            </p>
            <div className="timeline">
              {states.map((t, i) => (
                <span key={t} className={i <= step ? "lit" : ""}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div className="sample">
            <label>
              <GitBranch size={16} />
              main ← grades
            </label>
            <h4>{["1 row changed", "Merge complete", "Row restored"][step]}</h4>
            <code>
              {step === 0
                ? "− Asha     81"
                : step === 1
                  ? "✓ Asha     95"
                  : "✓ Asha     81"}
            </code>
            <code>
              {
                [
                  "+ Asha     95",
                  "1 update · 0 conflicts",
                  "1 record recovered",
                ][step]
              }
            </code>
          </div>
        )}
      </div>
      <div className="steps" aria-label="Illustrative example">
        {states.map((s, i) => (
          <button key={s} aria-pressed={step === i} onClick={() => set(i)}>
            {s}
          </button>
        ))}
      </div>
      <span className="caption">Interactive example</span>
    </div>
  );
}
function Study({ i, show }: { i: number; show: (v: View) => void }) {
  const p = projects[i],
    [layer, select] = useState(0);
  return (
    <article className="study">
      <Example index={i} />
      <div className="summary">
        <small>{p.label}</small>
        <h3>{p.name}</h3>
        <p>{p.description}</p>
        <div className="tags">
          {p.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="actions flex gap-5 flex-wrap">
          <button onClick={() => show({ src: p.image, title: p.alt })}>
            {i ? "View sign-in screen" : "View test report"}{" "}
            <Expand size={16} />
          </button>
          {i === 1 && (
            <>
              <a href="https://devopshub-seven.vercel.app/dashboard">
                Demo <ArrowUpRight size={16} />
              </a>
              <a href={github + "/DevOpsHub"}>
                GitHub <FaGithub />
              </a>
            </>
          )}
        </div>
        <details>
          <summary>
            Architecture &amp; results <ChevronRight />
          </summary>
          <div className="diagram">
            {p.layers.map(([l], n) => (
              <button
                key={l}
                aria-pressed={n === layer}
                onClick={() => select(n)}
              >
                {l}
              </button>
            ))}
          </div>
          <p>{p.layers[layer][1]}</p>
          <p>{p.details}</p>
        </details>
      </div>
    </article>
  );
}
function Work({ show }: { show: (v: View) => void }) {
  return (
    <Section
      id="projects"
      label="02 / Portfolio"
      title="Selected"
      accent="work."
    >
      <Study i={0} show={show} />
      <Study i={1} show={show} />
      <div className="duo">
        <article>
          <button
            className="thumb"
            onClick={() =>
              show({
                src: disaster,
                title: "DisasterVision AI · Image comparison interface",
              })
            }
          >
            <img
              src={disaster}
              loading="lazy"
              alt="Expand DisasterVision AI screenshot"
            />
            <Expand />
          </button>
          <h3>DisasterVision AI</h3>
          <p>
            I built React and TypeScript workflows for comparing satellite
            imagery before and after a disaster.
          </p>
          <a href={github + "/disastervision"}>
            View repository <ArrowUpRight />
          </a>
        </article>
        <article>
          <div className="college">
            <GraduationCap size={62} />
            CollegePro
          </div>
          <h3>CollegePro</h3>
          <p>
            I connected Django forms to MySQL so college staff could create,
            search and maintain student records.
          </p>
          <a href={github + "/collegepro"}>
            View repository <ArrowUpRight />
          </a>
        </article>
      </div>
    </Section>
  );
}
const skills = [
  [
    "Backend",
    Terminal,
    "Java 21, Spring Boot, Spring Security, JWT, Hibernate, REST APIs, Django",
  ],
  ["Data", Database, "PostgreSQL, MySQL, SQL, JDBC, JPA, Flyway"],
  [
    "Frontend",
    Monitor,
    "React, TypeScript, JavaScript, HTML, CSS, Tailwind CSS",
  ],
  [
    "Testing & delivery",
    GitBranch,
    "JUnit 5, Maven, Docker, Git, GitHub Actions, Postman",
  ],
] as const;
const jobs = [
  [
    "IEEE Computer Society",
    "Project Intern",
    "Bangalore Chapter · IAMPro’26",
    "Apr – Jul 2026",
    "I worked with three teammates to map out the DisasterVision AI architecture and build the frontend for satellite image comparison.",
    "earth",
  ],
  [
    "IEEE SIGHT",
    "Chapter Secretary",
    "IEEE Pune Section",
    "Feb 2026 – Present",
    "I volunteer as Secretary of the Pune Section’s Special Interest Group on Humanitarian Technology.",
    "people",
  ],
  [
    "EduSkills",
    "Java Full-Stack Intern",
    "EduSkills Foundation",
    "Jan – Mar 2026",
    "I used Java and JavaServer Pages during a remote internship in full-stack web development.",
    "java",
  ],
  [
    "AWS",
    "Cloud game development",
    "AWS training",
    "Oct – Dec 2025",
    "I completed remote training in cloud game development using Amazon Web Services.",
    "cloud",
  ],
  [
    "Sumago",
    "Web Developer Trainee",
    "Sumago Infotech · Nashik",
    "Jun – Jul 2023",
    "I built and tested CollegePro workflows using Django, MySQL and Bootstrap during industrial training.",
    "desk",
  ],
];
function Experience() {
  const [active, set] = useState(0);
  return (
    <>
      <Section
        id="skills"
        label="03 / Toolbox"
        title="Technical"
        accent="skills."
      >
        <div className="skills">
          {skills.map(([s, I, p]) => (
            <article key={s}>
              <I />
              <h3>{s}</h3>
              <p>{p}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section
        id="experience"
        label="04 / My journey"
        title="Experience &"
        accent="leadership."
      >
        <div className="jobs">
          {jobs.map(([name, title, company, date, body, pic], i) => (
            <button
              key={name}
              className={active === i ? "active" : ""}
              aria-expanded={active === i}
              aria-label={name + " · " + title}
              onClick={() => set(i)}
              onFocus={() => set(i)}
              onPointerMove={(e) => {
                if (
                  e.pointerType === "mouse" && (e.movementX || e.movementY) &&
                  window.matchMedia("(hover:hover)").matches
                )
                  set(i);
              }}
              style={{
                backgroundImage:
                  "url(" +
                  new URL(`./media/${pic}.webp`, import.meta.url).href +
                  ")",
              }}
            >
              <span className="idx">0{i + 1}</span>
              <span className="vertical">{name}</span>
              {active === i && (
                <motion.span
                  className="job"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.16 }}
                >
                  <small>{date}</small>
                  <strong>{title}</strong>
                  <b>{company}</b>
                  <span>{body}</span>
                </motion.span>
              )}
            </button>
          ))}
        </div>
      </Section>
    </>
  );
}
const awards = [
  [
    "IEEE YESIST12",
    "Grand finale selection",
    "Team EcoTrack · Maker Fair, 2026",
    "yesist12",
  ],
  ["CodeVerse", "Best Team Award", "24-hour hackathon · VIT Pune", "codeverse"],
  ["CodeZila", "Second place", "Hackathon · VIT Pune", "codezilla"],
];
function Awards({ show }: { show: (v: View) => void }) {
  const [first, set] = useState(0);
  return (
    <Section
      id="awards"
      label="05 / Recognition"
      title="Team"
      accent="highlights."
    >
      <div className="gallery">
        {awards.map((_, i) => {
          const [event, title, subtitle, pic] = awards[(first + i) % 3],
            src = new URL(`./media/achievements/${pic}.jpg`, import.meta.url)
              .href;
          return (
            <motion.button
              layout
              key={event}
              onClick={() => show({ src, title: event + " · " + title })}
            >
              <img src={src} alt={event + " announcement"} loading="lazy" />
              <Expand />
              <span>{event}</span>
              <strong>{title}</strong>
              {subtitle}
            </motion.button>
          );
        })}
      </div>
      <div className="flex items-center gap-2 mt-5">
        <p className="mr-auto">
          <Medal size={18} /> IEEEXtreme 19.0 · Best Performing Team at MMIT
        </p>
        <button
          className="circle"
          aria-label="Previous award"
          onClick={() => set((first + 2) % 3)}
        >
          <ChevronLeft />
        </button>
        <button
          className="circle"
          aria-label="Next award"
          onClick={() => set((first + 1) % 3)}
        >
          <ChevronRight />
        </button>
      </div>
    </Section>
  );
}
function Education() {
  return (
    <Section
      id="education"
      label="06 / Background"
      title="Education &"
      accent="credentials."
    >
      <div className="duo">
        <article>
          <GraduationCap />
          <h3>Computer Engineering</h3>
          {[
            ["2024 – 2027 · Expected", "BE · MMIT Pune", "9.28 / 10 CGPA"],
            [
              "2021 – 2024",
              "Diploma · Government Polytechnic, Jalgaon",
              "87.89%",
            ],
            ["2021", "SSC · Pratap Vidya Mandir, Chopda", "96%"],
          ].map(([date, title, score]) => (
            <div key={title} className="item">
              <small>{date}</small>
              <h4>{title}</h4>
              {score}
            </div>
          ))}
        </article>
        <article>
          <Medal />
          <h3>Professional learning</h3>
          <div className="item">
            <small>IEEE Computer Society</small>
            <h4>IAMPro’26 internship certificate</h4>Bangalore Chapter · July
            2026
          </div>
          <div className="item">
            <small>MongoDB University</small>
            <h4>MongoDB Java Developer Path</h4>Learning path completed · 12 of
            12 units
          </div>
          <a href={resume} download="Roshan_Patil_Software_Engineer.pdf">
            Download résumé <ArrowUpRight />
          </a>
        </article>
      </div>
    </Section>
  );
}
function Activity() {
  const [day, select] = useState(""),
    total = days.reduce((n, d) => n + Number(d[1]), 0);
  return (
    <Section
      id="activity"
      label="07 / Contributions"
      title="GitHub"
      accent="activity."
    >
      <article>
        <div className="flex justify-between items-center flex-wrap gap-3">
          <h3>
            <FaGithub />
            {total} contributions
          </h3>
          <a href={github}>
            @itsroshan09 <ArrowUpRight />
          </a>
        </div>
        <div
          className="calendar"
          tabIndex={0}
          aria-label="GitHub contributions across 52 weeks"
        >
          {days.map(([d, c]) => {
            const desc = d + " · " + c + " contributions";
            return (
              <span
                key={d}
                title={desc}
                onPointerEnter={() => select(desc)}
                onClick={() => select(desc)}
                style={{
                  backgroundColor: [
                    "#303032",
                    "#79431e",
                    "#b46120",
                    "#ed882b",
                    "#ffbd64",
                  ][
                    !c
                      ? 0
                      : Number(c) < 4
                        ? 1
                        : Number(c) < 10
                          ? 2
                          : Number(c) < 20
                            ? 3
                            : 4
                  ],
                }}
              />
            );
          })}
        </div>
        <div className="legend">
          <span>{day || "28 Dec 2025 – 26 Dec 2026"}</span>
          <span>52-week snapshot</span>
        </div>
      </article>
    </Section>
  );
}
function Contact() {
  const [label, set] = useState("Copy email");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      set("Copied");
    } catch {
      set("Select the email address to copy");
    }
    setTimeout(() => set("Copy email"), 2400);
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <small>08 / Contact</small>
        <h2>
          Let’s work <em>together.</em>
        </h2>
        <p>Open to Java backend and full-stack opportunities.</p>
        <div className="flex items-center flex-wrap gap-4">
          <a className="btn primary" href={"mailto:" + email}>
            {email}
            <ArrowUpRight size={18} />
          </a>
          <button onClick={copy} aria-live="polite">
            {label === "Copied" ? <Check size={17} /> : <Copy size={17} />}
            {label}
          </button>
        </div>
        <div className="foot flex items-center justify-between gap-4 flex-wrap">
          <span>© Roshan Kishor Patil</span>
          <Socials />
          <a href="#home">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
function App() {
  const [view, show] = useState<View | null>(null),
    dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (view) dialog.current?.showModal();
  }, [view]);
  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <main>
        <About />
        <Work show={show} />
        <Experience />
        <Awards show={show} />
        <Education />
        <Activity />
      </main>
      <Contact />
      <dialog
        ref={dialog}
        onClose={() => show(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        aria-label={view?.title}
      >
        {view && (
          <>
            <div className="flex items-center gap-3 justify-between">
              <a href={view.src} target="_blank" rel="noopener">
                {view.title} <ExternalLink size={16} />
              </a>
              <button
                aria-label="Close"
                className="circle"
                onClick={() => dialog.current?.close()}
              >
                <X />
              </button>
            </div>
            <img alt={view.title} src={view.src} />
          </>
        )}
      </dialog>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
