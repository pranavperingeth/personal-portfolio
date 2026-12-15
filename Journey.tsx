import { accent, Emblem, Showcase } from "./Emblem";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X, Copy } from "lucide-react";
import { projects, Project } from "./projects";
import { search } from "./search";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export const travel = { step: 0 };
export function useJourney(set: (i: number) => void, simple: boolean) {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("section"));
    const update = () => {
      const y = scrollY + innerHeight * 0.35;
      const index = Math.max(
        0,
        sections.findLastIndex((el) => el.offsetTop <= y),
      );
      set(index);
      const el = sections[index];
      travel.step =
        index +
        Math.max(0, Math.min(1, (scrollY - el.offsetTop) / el.offsetHeight));
    };
    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: update,
      onRefresh: update,
    });
    update();
    return () => trigger.kill();
  }, [simple]);
}
export function Projects({
  project,
  select,
}: {
  project?: Project;
  select: (p?: Project) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!project) return;
    const panel = dialog.current!;
    panel.showModal();
    const node = document.getElementById(project.id)!;
    const a = node.querySelector(".emblem")!.getBoundingClientRect(),
      b = panel.getBoundingClientRect();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      gsap.fromTo(
        panel,
        {
          x: a.x - b.x - b.width / 2 + a.width / 2,
          y: a.y - b.y - b.height / 2 + a.height / 2,
          scale: 0.08,
          borderRadius: 200,
          opacity: 0.3,
        },
        {
          x: 0,
          y: 0,
          scale: 1,
          borderRadius: 24,
          opacity: 1,
          duration: 0.48,
          ease: "power3.out",
        },
      );
  }, [project]);
  return (
    <section id="projects">
      <article>
        <div className="eyebrow">02 / PROJECTS</div>
        <h2>
          Selected work<span>.</span>
        </h2>
        {[false, true].map((contribution) => {
          const entries = projects.filter(
            (p) => !!p.contribution === contribution,
          );
          return (
            entries.length > 0 && (
              <div
                key={String(contribution)}
                className={contribution ? "contributions" : "repos"}
              >
                {contribution && (
                  <h3 className="eyebrow">Website contributions</h3>
                )}
                <div className="nodes">
                  {entries.map((p) => (
                    <button
                      style={accent(p)}
                      id={p.id}
                      key={p.id}
                      onClick={() => select(p)}
                    >
                      <Emblem project={p} />
                      {p.id === "leaguesim" && (
                        <svg className="pitch" viewBox="0 0 180 112" aria-hidden="true">
                          <rect x="2" y="2" width="176" height="108" rx="3" />
                          <path d="M90 2V110M2 24H31V88H2M178 24H149V88H178M2 42H12V70H2M178 42H168V70H178" />
                          <circle cx="90" cy="56" r="17" />
                          <circle cx="90" cy="56" r="2" fill="currentColor" />
                        </svg>
                      )}
                      <div>
                        {p.title}
                        <small>{p.label}</small>
                      </div>
                      <ArrowUpRight size={18} />
                    </button>
                  ))}
                </div>
              </div>
            )
          );
        })}
        <dialog
          aria-labelledby="work-title"
          className="work-panel"
          style={accent(project)}
          ref={dialog}
          onClose={() => select()}
        >
          <button
            className="close"
            aria-label="Close project"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          {project && <Showcase project={project} />}
          <div className="eyebrow">
            {project?.contribution ? "WEBSITE CONTRIBUTION" : "GITHUB PROJECT"}
          </div>
          <h3 id="work-title">{project?.title}</h3>
          <p>{project?.description}</p>
          {project?.url && (
            <a
              className="primary"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {project.contribution ? "Visit website" : "View on GitHub"}{" "}
              <ArrowUpRight />
            </a>
          )}
          {project?.demo && (
            <a
              className="demo"
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
            >
              Try demo <ArrowUpRight size={16} />
            </a>
          )}
        </dialog>
      </article>
    </section>
  );
}
const coords = [
  [25, 80],
  [105, 30],
  [120, 130],
  [210, 66],
  [285, 135],
  [332, 30],
  [411, 80],
];
const paths = [
  [0, 1],
  [0, 2],
  [1, 2],
  [1, 3],
  [2, 4],
  [3, 4],
  [3, 5],
  [4, 6],
  [5, 6],
];
const route = search(0, 6, (i) =>
  paths.flatMap(([a, b]) => (a === i ? [b] : b === i ? [a] : [])),
)
  .path.map((i) => coords[i].join(","))
  .join(" ");
export function Contact() {
  const [status, set] = useState("");
  const address = "pranavperingeth@gmail.com";
  return (
    <>
      <svg className="route" viewBox="0 0 436 190">
        {paths.map(([a, b]) => (
          <polyline
            key={a + "-" + b}
            points={coords[a] + " " + coords[b]}
            fill="none"
            stroke="#8581c9"
          />
        ))}
        <polyline
          className="pulse"
          points={route}
          pathLength="1"
          fill="none"
          stroke="#ffb21c"
          strokeWidth="3"
        />
        {coords.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i % 6 ? 6 : 11}
            fill={i % 6 ? "#ada7ff" : "#2fd4b5"}
          />
        ))}
        <text x="10" y="120">
          YOU
        </text>
        <text x="400" y="120">
          ME
        </text>
      </svg>
      <p className="contact-offer">
        Want a website like DrivSchoolWeb for your business? I build custom,
        responsive websites at affordable rates. Tell me what you have in mind
        and your budget — let’s bring it to life.
      </p>
      <div className="actions">
        <a href={"mailto:" + address}>{address}</a>
        <button
          aria-label="Copy email"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(address);
              set("Copied");
            } catch {
              set("Select the address to copy");
            }
          }}
        >
          <Copy size={17} />
        </button>
      </div>
      <small role="status">{status}</small>
    </>
  );
}
