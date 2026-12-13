import React, { useEffect, useState } from "react";
import { route, scan, x, y, width, height } from "./path.mjs";
const initial = new Set([
  4, 16, 28, 40, 52, 32, 33, 44, 56, 68, 80, 62, 74, 75, 77, 78,
]);
export default function Navigation({ t, paused }) {
  const [robot, move] = useState(73),
    [goal, target] = useState(22),
    [walls, update] = useState(initial),
    [edit, setEdit] = useState(false),
    [run, setRun] = useState(false);
  const path = route(robot, goal, walls),
    rays = scan(robot, walls);
  const next = path[1];
  const [cursor, focus] = useState(robot);
  function arrows(e, i) {
    const n =
      i +
      ({ ArrowLeft: -1, ArrowRight: 1, ArrowUp: -width, ArrowDown: width }[
        e.key
      ] ?? 0);
    if (i === n) return;
    e.preventDefault();
    if (n >= 0 && n < width * height && Math.abs(x(n) - x(i)) <= 1)
      e.currentTarget.parentElement.querySelectorAll("button")[n].focus();
  }
  useEffect(() => {
    if (paused || next === undefined) {
      setRun(false);
      return;
    }
    if (!run) return;
    const id = setTimeout(() => move(next), 260);
    return () => clearTimeout(id);
  }, [run, next, paused]);
  function choose(i) {
    if (edit) {
      if (i === goal || i === robot) return;
      const changed = new Set(walls);
      if (!changed.delete(i)) changed.add(i);
      update(changed);
    } else if (!walls.has(i)) target(i);
  }
  return (
    <div className="navigation">
      <div
        className="map"
        role="group"
        aria-label={t(
          "Map. Arrow keys to move, Enter to select.",
          "Carte. Flèches pour naviguer, Entrée pour sélectionner.",
        )}
      >
        <svg viewBox="0 0 12 8" aria-hidden="true">
          {[...walls].map((i) => (
            <rect
              key={i}
              x={x(i) + 0.04}
              y={y(i) + 0.04}
              width=".92"
              height=".92"
              rx=".12"
              fill="#35547c"
              stroke="#7193bb"
              strokeWidth=".025"
            />
          ))}
          {rays.map(([a, b, hit], i) => (
            <g key={i}>
              <line
                x1={x(robot) + 0.5}
                y1={y(robot) + 0.5}
                x2={a}
                y2={b}
                stroke="#2aaaff"
                strokeWidth=".018"
                opacity=".55"
              />
              <circle
                cx={a}
                cy={b}
                r=".048"
                fill={hit ? "#ffc478" : "#50acff"}
              />
            </g>
          ))}
          <polyline
            points={path
              .map((i) => [x(i) + 0.5, y(i) + 0.5].join(","))
              .join(" ")}
            stroke="#50f8db"
            fill="none"
            strokeWidth=".084"
            strokeDasharray=".16 .09"
          />
          <circle
            cx={x(goal) + 0.5}
            cy={y(goal) + 0.5}
            r=".31"
            fill="#20ebc855"
            stroke="#53ffe4"
            strokeWidth=".08"
          />
          <g
            transform={
              "translate(" +
              (x(robot) + 0.5) +
              " " +
              (y(robot) + 0.5) +
              ") rotate(" +
              (next === undefined
                ? 0
                : (Math.atan2(y(next) - y(robot), x(next) - x(robot)) * 180) /
                  Math.PI) +
              ")"
            }
          >
            <rect
              x="-.39"
              y="-.41"
              width=".78"
              height=".82"
              rx=".16"
              fill="white"
            />
            <path
              d="M-.31 -.38H.05M-.31 .38H.05"
              stroke="#688db8"
              strokeWidth=".13"
            />
            <path d="M-.1 -.21L.22 0L-.1 .21Z" fill="#0062ff" />
          </g>
        </svg>
        {Array.from({ length: width * height }, (_, i) => (
          <button
            key={i}
            tabIndex={i === cursor ? 0 : -1}
            onFocus={() => focus(i)}
            onKeyDown={(e) => arrows(e, i)}
            aria-label={[
              x(i) + 1 + " × " + (y(i) + 1),
              walls.has(i)
                ? "Obstacle"
                : i === robot
                  ? "Robot"
                  : i === goal
                    ? t("Target", "Cible")
                    : t("Free", "Libre"),
            ].join(" · ")}
            onClick={() => choose(i)}
          />
        ))}
      </div>
      <small role="status">
        {!path.length
          ? t("No route", "Trajet impossible")
          : next === undefined
            ? t("Arrived", "Arrivée")
            : "A* · " + (path.length - 1) + t(" steps", " pas")}{" "}
        · LiDAR {rays.filter((r) => r[2]).length}/48
      </small>
      <p>
        {edit
          ? t(
              "Toggle obstacles on the map.",
              "Ajoute ou retire des obstacles sur la carte.",
            )
          : t(
              "Select a destination on the map.",
              "Choisis une destination sur la carte.",
            )}
      </p>
      <div className="actions">
        <button
          className="btn primary"
          disabled={next === undefined}
          onClick={() => (paused ? move(next) : setRun(!run))}
        >
          {paused
            ? t("Step", "Un pas")
            : run
              ? "Pause"
              : t("Start", "Démarrer")}
        </button>
        <button
          className="btn"
          aria-pressed={edit}
          onClick={() => setEdit(!edit)}
        >
          Obstacles
        </button>
        <button
          className="btn"
          onClick={() => {
            move(73);
            target(22);
            update(initial);
            setRun(false);
            setEdit(false);
          }}
        >
          {t("Reset", "Réinitialiser")}
        </button>
      </div>
    </div>
  );
}
