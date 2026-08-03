import { GlassPanel } from "@/components/GlassPanel";
import {
  getDemoSignals,
  getSignalMapFocus,
  signalBoardStats,
  type ClimateSignal,
  type SignalStatus,
} from "@/data/demoSignals";

const statusTone: Record<SignalStatus, { label: string; color: string; track: string }> = {
  clear: { label: "Clear", color: "#3c9d83", track: "#d7ebe4" },
  watch: { label: "Watch", color: "#2778bc", track: "#d7e8f2" },
  advisory: { label: "Advisory", color: "#b17624", track: "#f0e6d4" },
};

type ClimateSignalBoardProps = {
  location: string;
};

function RegionalMap({
  location,
  signals,
}: {
  location: string;
  signals: ClimateSignal[];
}) {
  const focus = getSignalMapFocus(location);

  return (
    <div className="relative h-[210px] overflow-hidden rounded-xl border border-[#d5e6ec]/90 bg-[#e7f1f5]">
      <svg
        viewBox="0 0 360 210"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="map-sky" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d7ebf2" />
            <stop offset="55%" stopColor="#e8f2f6" />
            <stop offset="100%" stopColor="#f3f7f4" />
          </linearGradient>
          <linearGradient id="map-land" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c5dcc8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#a8c9b4" stopOpacity="0.85" />
          </linearGradient>
          <filter id="map-soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.2" />
          </filter>
        </defs>

        <rect width="360" height="210" fill="url(#map-sky)" />

        {/* Latitude / longitude grid */}
        {[40, 80, 120, 160, 200, 240, 280, 320].map((x) => (
          <line
            key={`v-${x}`}
            x1={x}
            y1="0"
            x2={x}
            y2="210"
            stroke="#9ebcc8"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
        ))}
        {[35, 70, 105, 140, 175].map((y) => (
          <line
            key={`h-${y}`}
            x1="0"
            y1={y}
            x2="360"
            y2={y}
            stroke="#9ebcc8"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
        ))}

        {/* Stylized landmass / terrain for the regional frame */}
        <path
          d="M18 148 C52 118, 78 96, 118 88 C152 82, 178 70, 214 78 C252 88, 286 74, 322 92 C338 100, 348 122, 342 148 C334 176, 298 188, 252 182 C214 178, 188 192, 148 186 C96 178, 54 188, 28 168 C16 160, 12 154, 18 148 Z"
          fill="url(#map-land)"
          stroke="#7eaa8f"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <path
          d="M62 132 C88 112, 118 108, 148 118 C176 128, 204 116, 236 124 C268 132, 292 128, 318 140"
          fill="none"
          stroke="#6f9d82"
          strokeOpacity="0.35"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M74 156 C110 146, 146 150, 182 142 C220 134, 258 146, 298 152"
          fill="none"
          stroke="#6f9d82"
          strokeOpacity="0.25"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Water accent (lake / gulf cue) */}
        <ellipse
          cx="292"
          cy="58"
          rx="46"
          ry="28"
          fill="#8fc0d4"
          fillOpacity="0.35"
          filter="url(#map-soft)"
        />
        <ellipse
          cx="292"
          cy="58"
          rx="34"
          ry="18"
          fill="#7bb3cb"
          fillOpacity="0.28"
        />

        {/* Focus city */}
        <circle cx="180" cy="105" r="4.5" fill="#14283b" />
        <circle cx="180" cy="105" r="9" fill="none" stroke="#14283b" strokeOpacity="0.25" />
        <text
          x="180"
          y="92"
          textAnchor="middle"
          fill="#14283b"
          fontSize="9"
          fontWeight="700"
          letterSpacing="0.06em"
        >
          {focus.label.toUpperCase()}
        </text>
      </svg>

      {/* Signal markers */}
      {signals.map((signal) => {
        const tone = statusTone[signal.status];
        return (
          <div
            key={`${signal.region}-pin`}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${signal.x}%`, top: `${signal.y}%` }}
            title={`${signal.region}: ${signal.metric} ${signal.reading}`}
          >
            <span
              className="absolute inset-0 -m-2 animate-ping rounded-full opacity-30"
              style={{ background: tone.color }}
            />
            <span
              className="relative block size-2.5 rounded-full ring-2 ring-white"
              style={{ background: tone.color }}
            />
          </div>
        );
      })}

      <div className="absolute bottom-2 left-2 rounded-md bg-white/75 px-2 py-1 text-[9px] font-semibold text-[#526d7e] backdrop-blur-sm">
        {location} · {focus.lat.toFixed(2)}°N {Math.abs(focus.lon).toFixed(2)}°W
      </div>
      <div className="absolute right-2 top-2 flex gap-1.5">
        {(["advisory", "watch", "clear"] as SignalStatus[]).map((status) => (
          <span
            key={status}
            className="flex items-center gap-1 rounded-md bg-white/75 px-1.5 py-1 text-[8px] font-bold uppercase tracking-[0.06em] text-[#5d7485] backdrop-blur-sm"
          >
            <span
              className="size-1.5 rounded-full"
              style={{ background: statusTone[status].color }}
            />
            {statusTone[status].label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ClimateSignalBoard({ location }: ClimateSignalBoardProps) {
  const signals = getDemoSignals(location);
  const stats = signalBoardStats(signals);

  return (
    <GlassPanel className="relative w-full max-w-[400px] p-4">
      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[.14em] text-[#7490a0]">
        <span>Climate signal map</span>
        <span className="text-[#43a589]">Live demo</span>
      </div>

      <div className="mt-3">
        <RegionalMap location={location} signals={signals} />
      </div>

      <div className="mt-3 space-y-2.5">
        {signals.map((signal) => {
          const tone = statusTone[signal.status];
          return (
            <div key={`${signal.region}-${signal.metric}`} className="grid gap-1">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-semibold text-[#14283b]">
                    {signal.region}
                  </p>
                  <p className="text-[9px] text-[#78909e]">
                    {signal.metric} · {signal.reading}
                  </p>
                </div>
                <span
                  className="shrink-0 rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em]"
                  style={{ color: tone.color, background: `${tone.color}14` }}
                >
                  {tone.label}
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full" style={{ background: tone.track }}>
                <div
                  className="h-full rounded-full transition-[width] duration-300"
                  style={{ width: `${signal.intensity}%`, background: tone.color }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-[#edf1f3]/80 pt-3 text-[9px] text-[#6b8291]">
        <span>
          <b className="block font-mono text-[15px] text-[#14283b]">{stats.activeSignals}</b>
          active signals
        </span>
        <span>
          <b className="block font-mono text-[15px] text-[#14283b]">{stats.industries}</b>
          industries
        </span>
        <span>
          <b className="block font-mono text-[15px] text-[#14283b]">{stats.confidence}%</b>
          confidence
        </span>
      </div>
    </GlassPanel>
  );
}
