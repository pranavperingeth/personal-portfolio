import type { CSSProperties } from "react";
import type { Project } from "./projects";
import "./emblems.css";

export const accent = (p?: Project) =>
  ({ "--ink": p?.color || "#2fd4b5" }) as CSSProperties;
const route = "M3 44H20V32H32V20H44V8H61";
const chain = "M7 40L22 16L42 45L57 19";

function SymbolArt({ id }: { id: string }) {
  switch (id) {
    case "drivschoolweb":
      return (
        <>
          <path d="M12 34L18 19H46L52 34" />
          <rect x="8" y="32" width="48" height="19" rx="6" fill="#383225" />
          <path d="M16 51V56M48 51V56M17 40H22M42 40H47M29 40H35" />
          <path className="white" d="M29 22V29H36" />
        </>
      );
    case "leaguesim":
      return (
        <>
          <path d="M32 4L56 12V29Q56 48 32 60Q8 48 8 29V12Z" fill="#20383a" />
          <path d="M22 47L32 53L42 47" strokeWidth="2.5" />
          <g className="football">
            <g className="football-panels" stroke="#17153c" strokeWidth="1.6">
              <circle cx="32" cy="29" r="16" fill="#f6fff0" />
              <path d="M32 22L39 27L36 35H28L25 27Z" fill="#17153c" />
              {[0, 72, 144, 216, 288].map((angle) => (
                <path
                  key={angle}
                  transform={`rotate(${angle} 32 29)`}
                  d="M32 22V17M27 14L32 17L37 14Q32 12 27 14Z"
                  fill="#17153c"
                />
              ))}
            </g>
          </g>
        </>
      );
    case "resume2portfolio":
      return (
        <>
          <g className="paper">
            <path d="M10 48V6H31L40 15V48Z" fill="#322862" />
            <path d="M30 7V17H39M17 23H30M17 30H24M17 37H21" />
          </g>
          <g className="window">
            <rect x="25" y="24" width="34" height="32" rx="5" fill="#21194c" />
            <path d="M25 33H59M32 29H33M39 29H40" />
            <path className="white" d="M38 40L33 45L38 50M46 40L51 45L46 50" />
          </g>
        </>
      );
    case "maze-runner":
      return (
        <>
          <path d="M8 36V8H36M8 52V56H56V16M20 8V24M32 8V12M8 32H12M20 56V52M32 44H44V32H56M44 44V48" />
          <path className="white draw" pathLength="1" d={route} />
          <circle
            className="runner"
            cx="61"
            cy="8"
            r="4"
            fill="currentColor"
            stroke="none"
          />
        </>
      );
    case "sih-project":
      return (
        <>
          <path
            opacity=".5"
            d="M7 40L42 45L22 16L57 19L42 45M22 16L37 5L57 19M7 40L22 56L42 45"
          />
          <path className="draw white" pathLength="1" d={chain} />
          {[
            [7, 40],
            [22, 16],
            [42, 45],
            [57, 19],
          ].map(([x, y], i) => (
            <circle
              key={i}
              className="signal"
              style={{ animationDelay: i * 0.4 + "s" }}
              cx={x}
              cy={y}
              r="5"
              fill="#231b39"
            />
          ))}
        </>
      );
    case "whatsapp-automator":
      return (
        <>
          <path d="M12 45A24 24 0 1 1 22 53L7 58Z" fill="#183843" />
          <path
            className="bolt"
            d="M36 15L20 35H31L28 49L45 27H34Z"
            fill="currentColor"
            strokeWidth="1"
          />
          <circle
            className="ping"
            cx="51"
            cy="12"
            r="7"
            fill="#effffb"
            stroke="#183843"
          />
        </>
      );
    case "talkingterm":
      return (
        <>
          <rect x="5" y="10" width="54" height="44" rx="8" fill="#122a3c" />
          <path d="M6 22H58M14 16H15M22 16H23" />
          <path className="prompt white" d="M17 30L26 38L17 46" />
          <path className="blink" d="M34 46H46" />
        </>
      );
    case "todofrme":
      return (
        <>
          <g className="reel">
            <path d="M9 24A24 24 0 1 1 12 46M4 14L9 24L19 19" />
            <path d="M32 8V12M56 32H52M32 56V52" />
          </g>
          <path className="bolt" d="M26 20V44L44 32Z" fill="currentColor" />
        </>
      );
    case "tathva":
      return (
        <>
          <g className="reel">
            {Array.from({ length: 8 }, (_, i) => (
              <path
                key={i}
                transform={"rotate(" + i * 45 + " 32 32)"}
                d="M32 20L26 11L32 3L38 11Z"
                fill="currentColor"
                strokeWidth="1"
              />
            ))}
          </g>
          <path className="white" d="M25 27H39M32 27V39" />
        </>
      );
    case "tathack":
      return (
        <>
          <g className="clamp">
            <path d="M19 17L4 32L19 47" />
          </g>
          <g className="clamp reverse">
            <path d="M45 17L60 32L45 47" />
          </g>
          <path className="draw white" pathLength="1" d="M37 6L25 58" />
        </>
      );
    default:
      return <path d="M32 5L56 19V45L32 59L8 45V19Z" />;
  }
}

export function Emblem({ project }: { project: Project }) {
  return (
    <svg
      className="emblem"
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <SymbolArt id={project.id} />
    </svg>
  );
}

export function Showcase({ project }: { project: Project }) {
  if (project.preview) {
    return (
      <div className="website-preview">
        <iframe
          src={project.preview}
          title={`${project.title} live website preview`}
          loading="lazy"
          sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        />
        <a href={project.preview} target="_blank" rel="noopener noreferrer">
          Open full website ↗
        </a>
      </div>
    );
  }
  return (
    <div className="showcase" aria-hidden="true">
      <svg
        className="circuits"
        viewBox="0 0 480 180"
        fill="none"
        stroke="currentColor"
      >
        {[0, 1].map((side) => (
          <g key={side} transform={side ? "translate(480) scale(-1 1)" : ""}>
            {[0, 1, 2, 3, 4].map((i) => {
              const y = 18 + 36 * i,
                end = 66 + 12 * i;
              const line =
                "M0 " +
                y +
                " H" +
                (48 + i * 13) +
                " L" +
                (48 + i * 13 + Math.abs(end - y)) +
                " " +
                end +
                " H172";
              return (
                <g key={i}>
                  <path d={line} opacity=".24" />
                  <path
                    className="packet"
                    d={line}
                    pathLength="1"
                    style={{ animationDelay: -(i * 0.71 + side) + "s" }}
                  />
                  <circle cx={48 + i * 13} cy={y} r="2" fill="currentColor" />
                </g>
              );
            })}
          </g>
        ))}
        <circle
          cx="240"
          cy="90"
          r="70"
          strokeDasharray="1 5"
          className="reel"
        />
        <circle
          cx="240"
          cy="90"
          r="61"
          strokeDasharray="38 58"
          className="reel reverse"
        />
      </svg>
      <Emblem project={project} />
    </div>
  );
}
