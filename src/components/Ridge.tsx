import { projectsData } from '../data/projects';
import { CREST, VIEW, buildLayers, type Point } from '../lib/ridge';

const area = (points: Point[]) =>
  `M${points.map((p) => p.join(',')).join('L')}L${VIEW.width},${VIEW.height}L0,${VIEW.height}Z`;

const layers = buildLayers();

// Left to right, so keyboard and phone-list order follow the mountain.
const pins = projectsData.flatMap((p) => (p.ridge ? [p.ridge] : [])).sort((a, b) => a.x - b.x);

export const Ridge = () => (
  <div className="ridge">
    <svg viewBox={`0 0 ${VIEW.width} ${VIEW.height}`} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <clipPath id="ridge-clip">
          <path d={area(CREST)} />
        </clipPath>
      </defs>
      <g clipPath="url(#ridge-clip)">
        <rect width={VIEW.width} height={VIEW.height} fill="#8fa096" />
        {layers.map(({ fill, points }) => (
          <g key={fill}>
            <path d={area(points)} fill={fill} />
            {[1, 2, 3].map((line) => (
              <polyline
                key={line}
                points={points.map(([x, y]) => `${x},${y + line * 8}`).join(' ')}
                fill="none"
                stroke="#f3f0e9"
                strokeOpacity=".09"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </g>
        ))}
      </g>
    </svg>
    {pins.map((pin) => (
      <a
        key={pin.label}
        className="pin"
        href={pin.href}
        target="_blank"
        rel="noopener noreferrer"
        style={{ left: `${(pin.x / VIEW.width) * 100}%`, top: `${(pin.y / VIEW.height) * 100}%` }}
      >
        <span>{pin.label}</span>
        <small>{pin.sub}</small>
      </a>
    ))}
  </div>
);
