import { hashString } from "@/lib/utils";

type Scene = "exterior" | "living" | "kitchen" | "bedroom" | "bath" | "twilight";

const PALETTES: Record<Scene, [string, string, string]> = {
  exterior: ["#dbeafe", "#93c5fd", "#1e3a8a"],
  living: ["#fef3c7", "#fcd34d", "#92400e"],
  kitchen: ["#ecfccb", "#bef264", "#365314"],
  bedroom: ["#ede9fe", "#c4b5fd", "#4c1d95"],
  bath: ["#cffafe", "#67e8f9", "#155e75"],
  twilight: ["#fce7f3", "#fb7185", "#7c2d12"],
};

function pickScene(seed: number): Scene {
  const scenes: Scene[] = [
    "exterior",
    "living",
    "kitchen",
    "bedroom",
    "bath",
    "twilight",
  ];
  return scenes[seed % scenes.length];
}

interface MockPhotoProps {
  seed: number | string;
  scene?: Scene;
  className?: string;
  rounded?: boolean;
}

export function MockPhoto({
  seed,
  scene,
  className,
  rounded = true,
}: MockPhotoProps) {
  const s = typeof seed === "string" ? hashString(seed) : seed;
  const actualScene = scene ?? pickScene(s);
  const [bg, mid, fg] = PALETTES[actualScene];
  const id = `mp-${s}`;

  return (
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      style={{ display: "block", width: "100%", height: "100%" }}
      aria-hidden
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={bg} />
          <stop offset="100%" stopColor={mid} />
        </linearGradient>
        <linearGradient id={`${id}-floor`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={mid} stopOpacity="0.4" />
          <stop offset="100%" stopColor={fg} stopOpacity="0.7" />
        </linearGradient>
      </defs>

      <rect width="800" height="600" fill={`url(#${id}-bg)`} />

      {actualScene === "exterior" && <Exterior fg={fg} mid={mid} s={s} />}
      {actualScene === "living" && <Living fg={fg} mid={mid} id={id} s={s} />}
      {actualScene === "kitchen" && <Kitchen fg={fg} mid={mid} s={s} />}
      {actualScene === "bedroom" && <Bedroom fg={fg} mid={mid} s={s} />}
      {actualScene === "bath" && <Bath fg={fg} mid={mid} s={s} />}
      {actualScene === "twilight" && <Twilight fg={fg} mid={mid} s={s} />}

      <rect width="800" height="600" fill="black" opacity="0.04" />
      {rounded && (
        <rect
          width="800"
          height="600"
          fill="none"
          stroke="black"
          strokeOpacity="0.06"
          strokeWidth="2"
        />
      )}
    </svg>
  );
}

function Exterior({ fg, mid, s }: { fg: string; mid: string; s: number }) {
  const houseX = 150 + (s % 80);
  return (
    <g>
      <rect y="420" width="800" height="180" fill={mid} opacity="0.5" />
      <polygon
        points={`${houseX + 80},220 ${houseX + 270},120 ${houseX + 460},220 ${houseX + 460},420 ${houseX + 80},420`}
        fill="white"
        opacity="0.95"
      />
      <polygon
        points={`${houseX + 80},220 ${houseX + 270},120 ${houseX + 460},220`}
        fill={fg}
        opacity="0.85"
      />
      <rect x={houseX + 240} y="320" width="60" height="100" fill={fg} />
      <rect x={houseX + 130} y="270" width="60" height="60" fill={mid} opacity="0.6" />
      <rect x={houseX + 360} y="270" width="60" height="60" fill={mid} opacity="0.6" />
      <circle cx="650" cy="120" r="48" fill="white" opacity="0.7" />
      <circle cx="720" cy="100" r="38" fill="white" opacity="0.5" />
    </g>
  );
}

function Living({
  fg,
  mid,
  id,
  s,
}: {
  fg: string;
  mid: string;
  id: string;
  s: number;
}) {
  return (
    <g>
      <rect y="380" width="800" height="220" fill={`url(#${id}-floor)`} />
      <rect x="80" y="120" width="220" height="280" fill="white" opacity="0.85" />
      <rect x="100" y="140" width="80" height="240" fill={mid} opacity="0.7" />
      <rect x="200" y="140" width="80" height="240" fill={mid} opacity="0.7" />
      <rect x="380" y="320" width="320" height="100" rx="14" fill={fg} opacity="0.8" />
      <rect x="380" y="290" width="320" height="40" rx="10" fill={fg} opacity="0.9" />
      <rect x="500" y="200" width="120" height="90" rx="6" fill="white" opacity="0.8" />
      <circle cx={560 + (s % 30)} cy="450" r="22" fill="white" opacity="0.6" />
    </g>
  );
}

function Kitchen({ fg, mid, s }: { fg: string; mid: string; s: number }) {
  return (
    <g>
      <rect y="420" width="800" height="180" fill={mid} opacity="0.55" />
      <rect x="60" y="280" width="680" height="140" fill="white" opacity="0.9" />
      <rect x="60" y="260" width="680" height="30" fill={fg} opacity="0.9" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect
          key={i}
          x={80 + i * 110}
          y="300"
          width="90"
          height="100"
          fill={fg}
          opacity="0.75"
        />
      ))}
      <rect x="320" y="120" width="160" height="120" fill="white" opacity="0.75" />
      <rect x="340" y="140" width="120" height="80" fill={mid} opacity="0.6" />
      <circle cx={400 + (s % 40)} cy="460" r="14" fill="white" opacity="0.7" />
    </g>
  );
}

function Bedroom({ fg, mid, s }: { fg: string; mid: string; s: number }) {
  return (
    <g>
      <rect y="420" width="800" height="180" fill={mid} opacity="0.55" />
      <rect x="180" y="260" width="440" height="180" rx="14" fill="white" opacity="0.92" />
      <rect x="180" y="220" width="440" height="60" rx="10" fill={fg} opacity="0.8" />
      <rect x="220" y="280" width="160" height="100" rx="10" fill={mid} opacity="0.7" />
      <rect x="420" y="280" width="160" height="100" rx="10" fill={mid} opacity="0.7" />
      <rect x="60" y="120" width="120" height="280" fill="white" opacity="0.7" />
      <rect x="80" y="140" width="80" height="240" fill={mid} opacity="0.55" />
      <circle cx={700 + (s % 20)} cy={170 + (s % 20)} r="44" fill="white" opacity="0.6" />
    </g>
  );
}

function Bath({ fg, mid, s }: { fg: string; mid: string; s: number }) {
  return (
    <g>
      <rect y="420" width="800" height="180" fill={mid} opacity="0.55" />
      <rect x="80" y="120" width="280" height="320" fill="white" opacity="0.85" />
      <rect x="120" y="160" width="200" height="100" rx="6" fill={mid} opacity="0.7" />
      <rect x="120" y="280" width="200" height="140" rx="14" fill={fg} opacity="0.7" />
      <rect x="460" y="280" width="240" height="140" rx="20" fill="white" opacity="0.85" />
      <rect x="500" y="320" width="160" height="60" rx="10" fill={mid} opacity="0.5" />
      <circle cx={580 + (s % 30)} cy="220" r="32" fill="white" opacity="0.7" />
    </g>
  );
}

function Twilight({ fg, mid, s }: { fg: string; mid: string; s: number }) {
  return (
    <g>
      <rect width="800" height="380" fill={fg} opacity="0.65" />
      <rect y="380" width="800" height="220" fill={mid} opacity="0.45" />
      <polygon
        points={`200,250 400,140 600,250 600,440 200,440`}
        fill="black"
        opacity="0.75"
      />
      <polygon points="200,250 400,140 600,250" fill="black" opacity="0.85" />
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={240 + i * 90}
          y="290"
          width="50"
          height="50"
          fill={mid}
          opacity={0.9 - i * 0.1}
        />
      ))}
      <circle cx={680 + (s % 30)} cy={110 + (s % 20)} r="42" fill="white" opacity="0.55" />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle
          key={i}
          cx={100 + i * 150}
          cy={60 + ((s + i * 7) % 20)}
          r="2"
          fill="white"
          opacity="0.8"
        />
      ))}
    </g>
  );
}

interface AvatarSvgProps {
  seed: string;
  name: string;
  className?: string;
  size?: number;
}

const AVATAR_PAIRS: Array<[string, string]> = [
  ["#fbbf24", "#92400e"],
  ["#34d399", "#065f46"],
  ["#60a5fa", "#1e3a8a"],
  ["#f472b6", "#831843"],
  ["#a78bfa", "#4c1d95"],
  ["#fb7185", "#7f1d1d"],
  ["#22d3ee", "#155e75"],
  ["#facc15", "#713f12"],
];

export function MockAvatar({ seed, name, className, size = 36 }: AvatarSvgProps) {
  const h = hashString(seed);
  const [bg, fg] = AVATAR_PAIRS[h % AVATAR_PAIRS.length];
  const ini =
    name
      .split(" ")
      .map((p) => p[0]?.toUpperCase())
      .filter(Boolean)
      .slice(0, 2)
      .join("") || "?";
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      className={className}
      aria-label={name}
    >
      <circle cx="20" cy="20" r="20" fill={bg} />
      <text
        x="20"
        y="25"
        textAnchor="middle"
        fontSize="15"
        fontWeight="600"
        fill={fg}
        fontFamily="var(--font-geist-sans), system-ui, sans-serif"
      >
        {ini}
      </text>
    </svg>
  );
}
