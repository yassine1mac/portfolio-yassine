import React from "react";
const range = (n) => Array.from({ length: n }, (_, i) => i);
export default function Diagram({ mode }) {
  return (
    <svg
      aria-hidden="true"
      className={"diagram d" + mode}
      viewBox="0 0 320 180"
      fill="none"
      stroke="currentColor"
    >
      {mode === 4 &&
        range(4).map((i) => (
          <g key={i}>
            {range(5).map((j) => (
              <g key={j}>
                {i < 3 &&
                  range(5).map((k) => (
                    <path
                      key={k}
                      opacity=".35"
                      d={`M${55 + i * 70} ${30 + j * 30} l70 ${(k - j) * 30}`}
                    />
                  ))}
                <circle
                  className="pulse"
                  style={{ animationDelay: i * 0.4 + "s" }}
                  cx={55 + i * 70}
                  cy={30 + j * 30}
                  r="5"
                  fill="currentColor"
                />
              </g>
            ))}
          </g>
        ))}
      {mode === 5 &&
        range(5).map((i) => (
          <g key={i}>
            <path
              className="flow"
              d={`M10 90H50L110 ${30 + i * 30}H210L270 90H310`}
            />
            <rect
              x="134"
              y={21 + i * 30}
              rx="4"
              width="52"
              height="18"
              fill="#163456"
            />
          </g>
        ))}
      {mode === 0 && (
        <>
          <path d="M22 135H95L165 65H285" strokeDasharray="4 5" />
          <rect x="146" y="110" width="55" height="45" fill="#163456" />
          <g className="drive">
            {range(15).map((i) => (
              <path
                key={i}
                transform={"rotate(" + (-85 + i * 10) + ")"}
                d="M0 0H63"
                opacity=".45"
              />
            ))}
            <rect
              x="-16"
              y="-19"
              width="31"
              height="38"
              fill="#eefaff"
              rx="6"
            />
            <path d="M-12 -19h16M-12 19h16" stroke="#698298" strokeWidth="6" />
            <circle r="6" />
            {[-10, 0, 10].map((i) => (
              <circle key={i} cx="14" cy={i} r="2" fill="#012238" />
            ))}
          </g>
        </>
      )}
      {mode === 1 && (
        <g fill="#e1efff">
          <path d="M110 170L120 79Q160 59 200 79L212 170Z" />
          <rect x="119" y="93" width="82" height="56" fill="#102442" rx="5" />
          <path className="flow" d="M125 120h20l6 -13 7 28 9 -34 9 19h18" />
          <ellipse cx="160" cy="41" rx="37" ry="31" />
          {[144, 176].map((x) => (
            <circle
              key={x}
              cx={x}
              cy="42"
              r="9"
              strokeWidth="3"
              fill="#071127"
            />
          ))}
          <path
            d="M153 59q7 6 14 0M115 86L96 152M205 86L231 117"
            strokeWidth="12"
          />
          <path
            className="wave"
            d="M231 117L254 57"
            strokeWidth="15"
            strokeLinecap="round"
          />
        </g>
      )}
      {mode === 2 && (
        <g strokeWidth="16" strokeLinecap="round">
          <path d="M69 152H142M105 150V120" />
          <g className="arm">
            <path d="M105 120L161 36L230 76" stroke="#bbd9ff" />
            {[
              [105, 120],
              [161, 36],
              [230, 76],
            ].map(([x, y]) => (
              <circle
                key={x}
                cx={x}
                cy={y}
                r="12"
                fill="#071126"
                strokeWidth="5"
              />
            ))}
            <path d="M210 110V96L230 84L250 96V110" strokeWidth="6" />
          </g>
        </g>
      )}
      {mode === 3 &&
        [80, 210].map((x, i) => (
          <g key={x} transform={"translate(" + x + " 0)"}>
            <g className={i ? "track" : ""}>
              <circle cy="53" r="16" />
              <path
                strokeWidth="4"
                d="M0 69V110L-18 144M0 110L20 144M-27 105L0 76L27 105"
              />
              <rect x="-40" y="28" width="80" height="124" stroke="#5dffcf" />
            </g>
          </g>
        ))}
    </svg>
  );
}
