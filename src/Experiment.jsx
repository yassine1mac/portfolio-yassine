import React, { lazy, Suspense, useRef, useState, useEffect } from "react";
import { useInView } from "framer-motion";
import Diagram from "./Diagram";
import Navigation from "./Navigation";
const Scenes = lazy(() => import("./Scenes"));
class Fallback extends React.Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.still : this.props.children;
  }
}
function Viewer({ mode, t, paused }) {
  const ref = useRef(),
    visible = useInView(ref),
    [loaded, load] = useState(false),
    [amount, set] = useState(50);
  useEffect(() => {
    if (
      !loaded &&
      visible &&
      !paused &&
      navigator.hardwareConcurrency > 4 &&
      !navigator.connection?.saveData
    ) {
      const gl = document.createElement("canvas").getContext("webgl2");
      if (gl) {
        load(true);
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      }
    }
  }, [visible, paused, loaded]);
  const still = (
    <div className="still">
      <Diagram mode={mode} />
    </div>
  );
  return (
    <div ref={ref}>
      {loaded && !paused ? (
        <Fallback still={still}>
          <Suspense fallback={still}>
            <div className="viewport">
              <Scenes mode={mode} visible={visible} amount={amount} />
            </div>
            <label>
              {mode === 2
                ? t("Elbow angle", "Angle du coude")
                : t("Signal speed", "Vitesse du signal")}
              <input
                type="range"
                value={amount}
                onChange={(e) => set(+e.target.value)}
              />
            </label>
            <p>{t("Drag to rotate.", "Fais glisser pour pivoter.")}</p>
          </Suspense>
        </Fallback>
      ) : (
        still
      )}
    </div>
  );
}
export function Vision({ t, paused }) {
  const [frame, set] = useState(0),
    [auto, play] = useState(true),
    ref = useRef(),
    visible = useInView(ref);
  useEffect(() => {
    if (!visible || paused || !auto) return;
    const id = setInterval(() => set((f) => (f + 1) % 120), 75);
    return () => clearInterval(id);
  }, [visible, paused, auto]);
  const phase = (frame * Math.PI) / 60;
  return (
    <div ref={ref}>
      <small>
        {t("Simulated demo", "Démo simulée")} · 02 ID · 28{" "}
        {t("keypoints", "points clés")}
      </small>
      <svg className="vision" viewBox="0 0 360 202">
        {[0, 1].map((i) => {
          const x = Math.round(90 + 180 * i + 35 * Math.sin(phase + i)),
            s = Math.sin(phase * 3 + i) * 16,
            c = i ? "#52ffce" : "#46bfff";
          const pts = [
            [0, 44],
            [0, 62],
            [-19, 65],
            [19, 65],
            [-24 + s, 88],
            [24 - s, 88],
            [-22 + s, 107],
            [22 - s, 107],
            [-12, 110],
            [12, 110],
            [-12 - s, 135],
            [12 + s, 135],
            [-13 - s, 163],
            [13 + s, 163],
          ];
          return (
            <g key={i} transform={"translate(" + x + " 0)"} stroke={c}>
              <rect
                x="-47"
                y="28"
                width="94"
                height="148"
                fill={c}
                fillOpacity=".06"
              />
              <text x="-47" y="21" fontSize="11" fill={c} stroke="none">
                ID 0{i + 1} · x {x}
              </text>
              <circle cy="44" r="11" fill="#46617a" />
              {[
                [0, 1],
                [1, 2, 4, 6],
                [1, 3, 5, 7],
                [1, 8, 10, 12],
                [1, 9, 11, 13],
                [8, 9],
              ].map((ids, j) => (
                <polyline
                  key={j}
                  points={ids.map((k) => pts[k].join(",")).join(" ")}
                  fill="none"
                  strokeWidth="4"
                  opacity=".6"
                />
              ))}
              {pts.map(([a, b], j) => (
                <circle key={j} cx={a} cy={b} r="3" fill="#fff" />
              ))}
            </g>
          );
        })}
      </svg>
      <label>
        {t("Frame", "Image")} {frame}
        <input
          type="range"
          min="0"
          max="119"
          value={frame}
          onChange={(e) => {
            play(false);
            set(+e.target.value);
          }}
        />
      </label>
      {!paused && (
        <button className="btn" onClick={() => play(!auto)}>
          {auto ? "Pause" : t("Play", "Lecture")}
        </button>
      )}
    </div>
  );
}
export default function Experiment(props) {
  if (props.mode === 0) return <Navigation {...props} />;
  if (props.mode === 1) return <Diagram mode={1} />;
  if (props.mode === 3) return <Vision {...props} />;
  return <Viewer {...props} />;
}
