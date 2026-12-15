import { fmt, orthographic, visiblePath } from "@/lib/geometry";

/**
 * Original orthographic graticule of the Earth, centred on Central Asia, in
 * the same drawing language as the ETERNA hero. Generated at render time as
 * static SVG; no client JavaScript. The single marker is decorative.
 */

const R = 100;
const LON0 = 68;
const LAT0 = 40;
const marker = { lon: 68, lat: 48 };

function buildGraticule() {
  const parallels: string[] = [];
  const meridians: string[] = [];
  for (let lat = -75; lat <= 75; lat += 15) {
    const pts = [];
    for (let lon = -180; lon <= 180; lon += 3) pts.push(orthographic(lon, lat, LON0, LAT0, R));
    parallels.push(visiblePath(pts));
  }
  for (let lon = -180; lon < 180; lon += 15) {
    const pts = [];
    for (let lat = -90; lat <= 90; lat += 3) pts.push(orthographic(lon, lat, LON0, LAT0, R));
    meridians.push(visiblePath(pts));
  }
  return { parallels, meridians };
}

const { parallels, meridians } = buildGraticule();
const pin = orthographic(marker.lon, marker.lat, LON0, LAT0, R);

/** Tick marks around the limb, every 5 degrees, longer every 15. */
const ticks = Array.from({ length: 72 }, (_, i) => {
  const a = (i * 5 * Math.PI) / 180;
  const major = i % 3 === 0;
  const r1 = 112;
  const r2 = major ? 120 : 116;
  return {
    d: `M${fmt(Math.cos(a) * r1)} ${fmt(Math.sin(a) * r1)}L${fmt(Math.cos(a) * r2)} ${fmt(Math.sin(a) * r2)}`,
    major,
  };
});

export function Globe({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="-132 -132 264 264" className={className} fill="none">
      <defs>
        <radialGradient id="globe-fill" cx="42%" cy="40%" r="75%">
          <stop offset="0%" stopColor="#1b2a21" stopOpacity="0.55" />
          <stop offset="70%" stopColor="#0a0d0b" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#060807" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="globe-limb" cx="50%" cy="50%" r="50%">
          <stop offset="86%" stopColor="#9db3a1" stopOpacity="0" />
          <stop offset="100%" stopColor="#9db3a1" stopOpacity="0.16" />
        </radialGradient>
      </defs>

      <g className="animate-spin-slow [transform-box:fill-box] [transform-origin:center]">
        <circle r="124" stroke="#f5f0e4" strokeOpacity="0.12" strokeWidth="0.3" strokeDasharray="0.6 3.2" />
        {ticks.map((t, i) => (
          <path
            key={i}
            d={t.d}
            stroke="#f5f0e4"
            strokeOpacity={t.major ? 0.45 : 0.2}
            strokeWidth={t.major ? 0.5 : 0.3}
          />
        ))}
      </g>

      <circle r="108" stroke="#f5f0e4" strokeOpacity="0.14" strokeWidth="0.3" />
      <circle r={R} fill="url(#globe-fill)" />
      <circle r={R} fill="url(#globe-limb)" />
      <circle r={R} stroke="#9db3a1" strokeOpacity="0.5" strokeWidth="0.45" />

      <g stroke="#bccabd" strokeWidth="0.28">
        {parallels.map((d, i) => (
          <path key={`p${i}`} d={d} strokeOpacity={i === 5 ? 0.42 : 0.2} />
        ))}
        {meridians.map((d, i) => (
          <path key={`m${i}`} d={d} strokeOpacity="0.17" />
        ))}
      </g>

      {pin.visible ? (
        <g>
          <circle
            cx={fmt(pin.x)}
            cy={fmt(pin.y)}
            r="1.8"
            fill="#9db3a1"
            className="animate-ping-soft [transform-box:fill-box] [transform-origin:center]"
          />
          <circle cx={fmt(pin.x)} cy={fmt(pin.y)} r="2.1" fill="#f5f0e4" />
          <circle cx={fmt(pin.x)} cy={fmt(pin.y)} r="5.2" stroke="#f5f0e4" strokeOpacity="0.6" strokeWidth="0.35" />
          <path
            d={`M${fmt(pin.x + 4)} ${fmt(pin.y - 4)}L${fmt(pin.x + 22)} ${fmt(pin.y - 22)}H${fmt(pin.x + 52)}`}
            stroke="#f5f0e4"
            strokeOpacity="0.55"
            strokeWidth="0.35"
            className="max-sm:hidden"
          />
          <text
            x={fmt(pin.x + 24)}
            y={fmt(pin.y - 25)}
            fill="#f5f0e4"
            fillOpacity="0.85"
            fontSize="3.4"
            letterSpacing="0.5"
            className="font-mono max-sm:hidden"
          >
            48.0°N 68.0°E
          </text>
          <text
            x={fmt(pin.x + 24)}
            y={fmt(pin.y - 17.6)}
            fill="#9db3a1"
            fontSize="2.9"
            letterSpacing="0.45"
            className="font-mono max-sm:hidden"
          >
            KAZAKH STEPPE
          </text>
        </g>
      ) : null}
    </svg>
  );
}
