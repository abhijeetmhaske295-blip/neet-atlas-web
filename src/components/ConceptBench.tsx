"use client";

import { useEffect, useRef, useState } from "react";

type BenchId = "lens" | "ydse" | "carnot" | "kinetics" | "bohr" | "buffer";

interface BenchMeta {
  id: BenchId;
  subject: "Physics" | "Chemistry";
  name: string;
  slug: string;
}

const BENCHES: BenchMeta[] = [
  { id: "lens", subject: "Physics", name: "Convex Lens Ray Bench", slug: "ray-wave-optics" },
  { id: "ydse", subject: "Physics", name: "YDSE Fringe Simulator", slug: "ray-wave-optics" },
  { id: "carnot", subject: "Physics", name: "Carnot Cycle P–V Lab", slug: "physics-thermodynamics" },
  { id: "kinetics", subject: "Chemistry", name: "1st-Order Decay Curve", slug: "chemical-kinetics" },
  { id: "bohr", subject: "Chemistry", name: "Bohr H-Atom Transitions", slug: "atomic-structure" },
  { id: "buffer", subject: "Chemistry", name: "Weak-Acid Buffer pH", slug: "equilibrium" },
];

function wavelengthToHex(nm: number): string {
  let r = 0, g = 0, b = 0;
  if (nm >= 380 && nm < 440) { r = -(nm - 440) / 60; b = 1; }
  else if (nm < 490) { g = (nm - 440) / 50; b = 1; }
  else if (nm < 510) { g = 1; b = -(nm - 510) / 20; }
  else if (nm < 580) { r = (nm - 510) / 70; g = 1; }
  else if (nm < 645) { r = 1; g = -(nm - 645) / 65; }
  else { r = 1; }
  const h = (v: number) => Math.round(Math.max(0, Math.min(255, v * 255))).toString(16).padStart(2, "0");
  return `#${h(r)}${h(g)}${h(b)}`;
}

export function ConceptBench({ slug, mode = "single" }: { slug?: string; mode?: "single" | "all" }) {
  const matching = mode === "all" ? BENCHES : BENCHES.filter((b) => b.slug === slug);
  const [active, setActive] = useState<BenchId>(matching[0]?.id ?? "lens");

  // Shared parameters
  const [u, setU] = useState(30);
  const [f, setF] = useState(12);
  const [lambda, setLambda] = useState(550);
  const [dMm, setDMm] = useState(0.5);
  const [dM, setDM] = useState(1.5);
  const [tH, setTH] = useState(600);
  const [tC, setTC] = useState(300);
  const [k, setK] = useState(0.035);
  const [t, setT] = useState(20);
  const [nI, setNI] = useState(3);
  const [nF, setNF] = useState(2);
  const [pKa, setPKa] = useState(4.76);
  const [logRatio, setLogRatio] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (matching.length > 0 && !matching.some((m) => m.id === active)) {
      setActive(matching[0].id);
    }
  }, [slug, mode]);

  useEffect(() => {
    if (active !== "ydse" || !canvasRef.current) return;
    const c = canvasRef.current;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const w = c.width, h = c.height;
    const betaMm = ((lambda * 1e-9 * dM) / (dMm * 1e-3)) * 1000;
    const col = wavelengthToHex(lambda);
    const r = parseInt(col.slice(1, 3), 16);
    const g = parseInt(col.slice(3, 5), 16);
    const b = parseInt(col.slice(5, 7), 16);

    ctx.fillStyle = "#11141B";
    ctx.fillRect(0, 0, w, h);

    const spanMm = 16;
    for (let x = 0; x < w; x++) {
      const yMm = (x / w - 0.5) * spanMm;
      const phase = (Math.PI * yMm) / betaMm;
      const intensity = Math.pow(Math.cos(phase), 2);
      const env = 0.55 + 0.45 * Math.pow(Math.cos(phase * 0.16), 2);
      const alpha = Math.max(0.03, Math.min(1, intensity * env));
      ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
      ctx.fillRect(x, 0, 1, h - 22);
    }
    ctx.fillStyle = "#F6F5F1";
    ctx.font = "11px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText("−8 mm", 8, h - 6);
    ctx.fillText("Central max (y = 0)", w / 2 - 64, h - 6);
    ctx.fillText("+8 mm", w - 46, h - 6);
  }, [active, lambda, dMm, dM]);

  if (matching.length === 0) return null;

  const current = matching.find((b) => b.id === active) ?? matching[0];

  const resetAll = () => {
    setU(30); setF(12);
    setLambda(550); setDMm(0.5); setDM(1.5);
    setTH(600); setTC(300);
    setK(0.035); setT(20);
    setNI(3); setNF(2);
    setPKa(4.76); setLogRatio(0);
  };

  // Lens calculations
  const ox = 220, oy = 100, scale = 3.6;
  const objX = ox - u * scale, objH = 42, objTopY = oy - objH;
  const invV = 1 / f - 1 / u;
  const isAtInf = Math.abs(invV) < 0.002;
  const isVirtual = !isAtInf && invV < 0;
  const vCm = isAtInf ? 999 : 1 / invV;
  const mag = isAtInf ? 99 : vCm / -u;
  const clampedV = Math.max(-54, Math.min(54, vCm));
  const imgX = ox + clampedV * scale;
  const imgH = isAtInf ? 0 : Math.max(-72, Math.min(72, objH * mag));
  const imgTipY = oy - imgH;
  const slope1 = objH / (f * scale);
  const slope2 = (oy - objTopY) / (ox - objX);

  // YDSE calculations
  const betaMm = ((lambda * 1e-9 * dM) / (dMm * 1e-3)) * 1000;

  // Carnot calculations
  const eff = 1 - tC / tH;
  const yTop = Math.max(24, 118 - (tH / tC) * 28);
  const yBot = 148;

  // Kinetics calculations
  const tHalf = 0.693 / k;
  const remPct = Math.exp(-k * t) * 100;
  const kPts: string[] = [];
  for (let i = 0; i <= 80; i++) {
    kPts.push(`${(50 + (i / 80) * 335).toFixed(1)},${(158 - Math.exp(-k * i) * 136).toFixed(1)}`);
  }

  // Bohr calculations
  const dE = -13.6 / (nI * nI) - -13.6 / (nF * nF);
  const bohrLambda = 1240 / dE;
  const series = nF === 1 ? "Lyman (UV)" : nF === 2 ? "Balmer (Visible)" : "Paschen (IR)";
  const yMap: Record<number, number> = { 1: 170, 2: 88, 3: 56, 4: 40, 5: 29, 6: 22 };
  const bohrCol = nF === 2 && bohrLambda >= 380 && bohrLambda <= 700 ? wavelengthToHex(bohrLambda) : "#1F57C8";

  // Buffer calculations
  const ratio = Math.pow(10, logRatio);
  const pH = pKa + logRatio;
  const inZone = Math.abs(logRatio) <= 1.0;
  const bPts: string[] = [];
  for (let i = -20; i <= 20; i++) {
    const lr = i / 10;
    const bx = 40 + ((lr + 2) / 4) * 340;
    const by = 158 - (Math.max(0, Math.min(14, pKa + lr)) / 14) * 136;
    bPts.push(`${bx.toFixed(1)},${by.toFixed(1)}`);
  }
  const bPx = 40 + ((logRatio + 2) / 4) * 340;
  const bPy = 158 - (Math.max(0, Math.min(14, pH)) / 14) * 136;

  return (
    <section className="my-6 rounded-2xl border border-black/10 bg-[#F6F5F1] p-4 sm:p-5 text-[#14171F]">
      {/* Selector Tabs (shown when 2+ benches match) */}
      {matching.length > 1 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {matching.map((b) => {
            const on = b.id === active;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => setActive(b.id)}
                className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors ${
                  on
                    ? "border-[#1F57C8] bg-[#EDF2FC] text-[#163E91]"
                    : "border-black/10 bg-white text-[#525866] hover:border-black/20 hover:text-[#14171F]"
                }`}
              >
                <div className="text-[10px] opacity-75">{b.subject}</div>
                <div className="font-semibold">{b.name}</div>
              </button>
            );
          })}
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        {/* Visual Panel */}
        <div className="rounded-2xl border border-black/10 bg-white p-4 sm:p-5">
          <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
            <span
              className={`rounded-md px-2 py-0.5 font-medium ${
                current.subject === "Physics"
                  ? "bg-[#EDF2FC] text-[#163E91]"
                  : "bg-[#FBF1DF] text-[#8A5306]"
              }`}
            >
              {current.subject}
            </span>
            <span className="rounded-md bg-[#F0EFEA] px-2 py-0.5 font-mono text-[11px] text-[#525866]">
              /chapters/{current.slug}
            </span>
          </div>
          <h3 className="text-lg font-semibold tracking-tight">{current.name}</h3>

          <div className="mt-3 rounded-xl border border-black/10 bg-[#F6F5F1] p-3">
            {current.id === "lens" && (
              <svg viewBox="0 0 440 200" className="block h-auto w-full">
                <line x1="12" y1={oy} x2="428" y2={oy} stroke="#A1A8B6" strokeWidth="1" strokeDasharray="4 4" />
                {[-2, -1, 1, 2].map((mult) => {
                  const px = ox + mult * f * scale;
                  if (px < 18 || px > 422) return null;
                  return (
                    <g key={mult}>
                      <circle cx={px} cy={oy} r="2.4" fill="#525866" />
                      <text x={px - (Math.abs(mult) === 2 ? 8 : 4)} y={oy + 16} fontSize="10" fill="#525866" fontFamily="ui-monospace,monospace">
                        {Math.abs(mult) === 2 ? "2F" : "F"}
                      </text>
                    </g>
                  );
                })}
                <ellipse cx={ox} cy={oy} rx="7" ry="70" fill="#EDF2FC" stroke="#1F57C8" strokeWidth="2" />
                <line x1={objX} y1={objTopY} x2={ox} y2={objTopY} stroke="#1F57C8" strokeWidth="1.8" />
                <line x1={ox} y1={objTopY} x2="420" y2={objTopY + slope1 * (420 - ox)} stroke="#1F57C8" strokeWidth="1.6" />
                <line x1={objX} y1={objTopY} x2="420" y2={oy + slope2 * (420 - ox)} stroke="#525866" strokeWidth="1.2" opacity="0.75" />
                {isVirtual && (
                  <line x1={ox} y1={objTopY} x2={imgX} y2={imgTipY} stroke="#1F57C8" strokeWidth="1.2" strokeDasharray="4 3" />
                )}
                <line x1={objX} y1={oy} x2={objX} y2={objTopY + 6} stroke="#14171F" strokeWidth="2.4" />
                <polygon points={`${objX},${objTopY} ${objX - 4},${objTopY + 8} ${objX + 4},${objTopY + 8}`} fill="#14171F" />
                {!isAtInf && Math.abs(vCm) <= 54 && (
                  <>
                    <line x1={imgX} y1={oy} x2={imgX} y2={imgTipY} stroke={isVirtual ? "#8A5306" : "#157347"} strokeWidth="2.4" strokeDasharray={isVirtual ? "4 2" : undefined} />
                    <circle cx={imgX} cy={imgTipY} r="3.2" fill={isVirtual ? "#8A5306" : "#157347"} />
                  </>
                )}
              </svg>
            )}

            {current.id === "ydse" && (
              <canvas ref={canvasRef} width={600} height={132} className="block h-[132px] w-full rounded-lg border border-black/10 bg-[#11141B]" />
            )}

            {current.id === "carnot" && (
              <svg viewBox="0 0 420 190" className="block h-auto w-full">
                <line x1="48" y1="162" x2="390" y2="162" stroke="#14171F" strokeWidth="1.6" />
                <line x1="48" y1="162" x2="48" y2="16" stroke="#14171F" strokeWidth="1.6" />
                <path d={`M98,${yTop} Q172,${yTop + 14} 236,${yTop + 34} L318,${yBot} Q218,${yBot - 8} 146,${yBot - 22} Z`} fill="#EDF2FC" stroke="#1F57C8" strokeWidth="2.2" />
                <circle cx="98" cy={yTop} r="3.5" fill="#14171F" />
                <text x="80" y={yTop - 8} fontSize="11" fill="#14171F" fontFamily="ui-monospace,monospace">1 (T_H)</text>
                <circle cx="236" cy={yTop + 34} r="3.5" fill="#14171F" />
                <text x="244" y={yTop + 34} fontSize="11" fill="#14171F" fontFamily="ui-monospace,monospace">2</text>
                <circle cx="318" cy={yBot} r="3.5" fill="#14171F" />
                <text x="325" y={yBot + 3} fontSize="11" fill="#14171F" fontFamily="ui-monospace,monospace">3 (T_C)</text>
                <circle cx="146" cy={yBot - 22} r="3.5" fill="#14171F" />
                <text x="128" y={yBot - 28} fontSize="11" fill="#14171F" fontFamily="ui-monospace,monospace">4</text>
                <text x="176" y={(yTop + yBot) / 2 + 6} fontSize="12" fontWeight="600" fill="#163E91" fontFamily="ui-monospace,monospace">W_net</text>
                <text x="24" y="24" fontSize="12" fontWeight="600" fill="#14171F" fontFamily="ui-monospace,monospace">P</text>
                <text x="394" y="166" fontSize="12" fontWeight="600" fill="#14171F" fontFamily="ui-monospace,monospace">V</text>
              </svg>
            )}

            {current.id === "kinetics" && (
              <svg viewBox="0 0 420 190" className="block h-auto w-full">
                <line x1="50" y1="158" x2="385" y2="158" stroke="#14171F" strokeWidth="1.6" />
                <line x1="50" y1="158" x2="50" y2="22" stroke="#14171F" strokeWidth="1.6" />
                <polyline points={kPts.join(" ")} fill="none" stroke="#1F57C8" strokeWidth="2.4" />
                {tHalf <= 80 && (
                  <>
                    <line x1="50" y1="90" x2={50 + (tHalf / 80) * 335} y2="90" stroke="#8A5306" strokeDasharray="4 3" strokeWidth="1.2" />
                    <line x1={50 + (tHalf / 80) * 335} y1="90" x2={50 + (tHalf / 80) * 335} y2="158" stroke="#8A5306" strokeDasharray="4 3" strokeWidth="1.2" />
                    <circle cx={50 + (tHalf / 80) * 335} cy="90" r="3.5" fill="#8A5306" />
                    <text x={50 + (tHalf / 80) * 335 - 8} y="173" fontSize="10" fill="#8A5306" fontFamily="ui-monospace,monospace">t½</text>
                  </>
                )}
                <line x1={50 + (t / 80) * 335} y1={158 - Math.exp(-k * t) * 136} x2={50 + (t / 80) * 335} y2="158" stroke="#157347" strokeWidth="1.4" strokeDasharray="3 2" />
                <circle cx={50 + (t / 80) * 335} cy={158 - Math.exp(-k * t) * 136} r="4.2" fill="#157347" />
                <text x="12" y="28" fontSize="10" fill="#525866" fontFamily="ui-monospace,monospace">100%</text>
                <text x="18" y="93" fontSize="10" fill="#8A5306" fontFamily="ui-monospace,monospace">50%</text>
                <text x="348" y="173" fontSize="10" fill="#525866" fontFamily="ui-monospace,monospace">80 min</text>
              </svg>
            )}

            {current.id === "bohr" && (
              <svg viewBox="0 0 420 190" className="block h-auto w-full">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <g key={n}>
                    <line x1="64" y1={yMap[n]} x2="365" y2={yMap[n]} stroke={n === nI || n === nF ? "#14171F" : "#C9CDD6"} strokeWidth={n === nI || n === nF ? 2 : 1} />
                    <text x="16" y={yMap[n] + 4} fontSize="11" fill="#525866" fontFamily="ui-monospace,monospace">n={n}</text>
                    <text x="372" y={yMap[n] + 4} fontSize="10" fill="#767D8C" fontFamily="ui-monospace,monospace">{(-13.6 / (n * n)).toFixed(2)}</text>
                  </g>
                ))}
                <line x1="215" y1={yMap[nI]} x2="215" y2={yMap[nF] - 6} stroke={bohrCol} strokeWidth="2.8" />
                <polygon points={`215,${yMap[nF]} 210,${yMap[nF] - 9} 220,${yMap[nF] - 9}`} fill={bohrCol} />
                <text x="228" y={(yMap[nI] + yMap[nF]) / 2 + 4} fontSize="11" fontWeight="600" fill={bohrCol} fontFamily="ui-monospace,monospace">
                  ΔE = {dE.toFixed(2)} eV
                </text>
              </svg>
            )}

            {current.id === "buffer" && (
              <svg viewBox="0 0 420 190" className="block h-auto w-full">
                <rect x="125" y="22" width="170" height="136" fill="#EAF5EF" opacity="0.8" />
                <line x1="40" y1="158" x2="380" y2="158" stroke="#14171F" strokeWidth="1.6" />
                <line x1="40" y1="158" x2="40" y2="22" stroke="#14171F" strokeWidth="1.6" />
                <polyline points={bPts.join(" ")} fill="none" stroke="#1F57C8" strokeWidth="2.4" />
                <circle cx={bPx} cy={bPy} r="5" fill="#1F57C8" stroke="#FFFFFF" strokeWidth="1.5" />
                <text x="165" y="38" fontSize="10" fontWeight="600" fill="#157347">Buffer zone (pKa ± 1)</text>
                <text x="12" y="27" fontSize="10" fill="#525866" fontFamily="ui-monospace,monospace">pH 14</text>
                <text x="18" y="158" fontSize="10" fill="#525866" fontFamily="ui-monospace,monospace">pH 0</text>
                <text x="326" y="173" fontSize="10" fill="#525866" fontFamily="ui-monospace,monospace">log(ratio)</text>
              </svg>
            )}
          </div>
        </div>

        {/* Controls & Live Readouts */}
        <div className="flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-4 sm:p-5">
          <div>
            <h4 className="text-sm font-semibold">Controls</h4>

            {current.id === "lens" && (
              <div className="mt-3 space-y-4">
                <label className="block text-xs">
                  <div className="mb-1 flex justify-between"><span className="text-[#525866]">Object distance u</span><span className="font-mono font-medium">−{u} cm</span></div>
                  <input type="range" min={6} max={50} step={1} value={u} onChange={(e) => setU(Number(e.target.value))} className="w-full accent-[#1F57C8]" />
                </label>
                <label className="block text-xs">
                  <div className="mb-1 flex justify-between"><span className="text-[#525866]">Focal length f</span><span className="font-mono font-medium">+{f} cm</span></div>
                  <input type="range" min={8} max={20} step={1} value={f} onChange={(e) => setF(Number(e.target.value))} className="w-full accent-[#1F57C8]" />
                </label>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="rounded-lg border border-black/10 bg-[#F6F5F1] p-2.5"><div className="text-[11px] text-[#767D8C]">Image v</div><div className="font-mono text-sm font-medium">{isAtInf ? "∞" : `${vCm > 0 ? "+" : "−"}${Math.abs(vCm).toFixed(1)} cm`}</div></div>
                  <div className="rounded-lg border border-black/10 bg-[#F6F5F1] p-2.5"><div className="text-[11px] text-[#767D8C]">Magnification</div><div className="font-mono text-sm font-medium">{isAtInf ? "∞" : `${mag > 0 ? "+" : "−"}${Math.abs(mag).toFixed(2)}×`}</div></div>
                  <div className="col-span-2 rounded-lg border border-black/10 bg-[#F6F5F1] p-2.5"><div className="text-[11px] text-[#767D8C]">Nature</div><div className="font-mono text-sm font-medium">{isAtInf ? "At infinity" : isVirtual ? "Virtual, erect" : "Real, inverted"}</div></div>
                </div>
              </div>
            )}

            {current.id === "ydse" && (
              <div className="mt-3 space-y-4">
                <label className="block text-xs">
                  <div className="mb-1 flex justify-between"><span className="text-[#525866]">Wavelength λ</span><span className="font-mono font-medium">{lambda} nm</span></div>
                  <input type="range" min={400} max={700} step={5} value={lambda} onChange={(e) => setLambda(Number(e.target.value))} className="w-full accent-[#1F57C8]" />
                </label>
                <label className="block text-xs">
                  <div className="mb-1 flex justify-between"><span className="text-[#525866]">Slit separation d</span><span className="font-mono font-medium">{dMm.toFixed(2)} mm</span></div>
                  <input type="range" min={0.2} max={1.2} step={0.05} value={dMm} onChange={(e) => setDMm(Number(e.target.value))} className="w-full accent-[#1F57C8]" />
                </label>
                <label className="block text-xs">
                  <div className="mb-1 flex justify-between"><span className="text-[#525866]">Screen distance D</span><span className="font-mono font-medium">{dM.toFixed(2)} m</span></div>
                  <input type="range" min={0.5} max={2.5} step={0.1} value={dM} onChange={(e) => setDM(Number(e.target.value))} className="w-full accent-[#1F57C8]" />
                </label>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="rounded-lg border border-black/10 bg-[#F6F5F1] p-2.5"><div className="text-[11px] text-[#767D8C]">Fringe width β</div><div className="font-mono text-sm font-medium">{betaMm.toFixed(2)} mm</div></div>
                  <div className="rounded-lg border border-black/10 bg-[#F6F5F1] p-2.5"><div className="text-[11px] text-[#767D8C]">Fringes per cm</div><div className="font-mono text-sm font-medium">{(10 / betaMm).toFixed(1)}</div></div>
                </div>
              </div>
            )}

            {current.id === "carnot" && (
              <div className="mt-3 space-y-4">
                <label className="block text-xs">
                  <div className="mb-1 flex justify-between"><span className="text-[#525866]">Source T_H</span><span className="font-mono font-medium">{tH} K</span></div>
                  <input type="range" min={400} max={1000} step={10} value={tH} onChange={(e) => { const v = Number(e.target.value); setTH(v); if (tC >= v - 20) setTC(v - 20); }} className="w-full accent-[#1F57C8]" />
                </label>
                <label className="block text-xs">
                  <div className="mb-1 flex justify-between"><span className="text-[#525866]">Sink T_C</span><span className="font-mono font-medium">{tC} K</span></div>
                  <input type="range" min={150} max={tH - 20} step={10} value={tC} onChange={(e) => setTC(Number(e.target.value))} className="w-full accent-[#1F57C8]" />
                </label>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="rounded-lg border border-black/10 bg-[#F6F5F1] p-2.5"><div className="text-[11px] text-[#767D8C]">Efficiency η</div><div className="font-mono text-sm font-medium">{(eff * 100).toFixed(1)}%</div></div>
                  <div className="rounded-lg border border-black/10 bg-[#F6F5F1] p-2.5"><div className="text-[11px] text-[#767D8C]">Rejected Q_C/Q_H</div><div className="font-mono text-sm font-medium">{((1 - eff) * 100).toFixed(1)}%</div></div>
                </div>
              </div>
            )}

            {current.id === "kinetics" && (
              <div className="mt-3 space-y-4">
                <label className="block text-xs">
                  <div className="mb-1 flex justify-between"><span className="text-[#525866]">Rate constant k</span><span className="font-mono font-medium">{k.toFixed(3)} min⁻¹</span></div>
                  <input type="range" min={0.01} max={0.12} step={0.005} value={k} onChange={(e) => setK(Number(e.target.value))} className="w-full accent-[#1F57C8]" />
                </label>
                <label className="block text-xs">
                  <div className="mb-1 flex justify-between"><span className="text-[#525866]">Elapsed time t</span><span className="font-mono font-medium">{t} min</span></div>
                  <input type="range" min={0} max={80} step={1} value={t} onChange={(e) => setT(Number(e.target.value))} className="w-full accent-[#1F57C8]" />
                </label>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="rounded-lg border border-black/10 bg-[#F6F5F1] p-2.5"><div className="text-[11px] text-[#767D8C]">Half-life t½</div><div className="font-mono text-sm font-medium">{tHalf.toFixed(1)} min</div></div>
                  <div className="rounded-lg border border-black/10 bg-[#F6F5F1] p-2.5"><div className="text-[11px] text-[#767D8C]">Remaining</div><div className="font-mono text-sm font-medium">{remPct.toFixed(1)}%</div></div>
                </div>
              </div>
            )}

            {current.id === "bohr" && (
              <div className="mt-3 space-y-4">
                <div className="text-xs">
                  <div className="mb-1.5 text-[#525866]">Initial level n_i</div>
                  <div className="flex flex-wrap gap-1.5">
                    {[2, 3, 4, 5, 6].map((n) => (
                      <button key={n} type="button" disabled={n <= nF} onClick={() => setNI(n)} className={`h-8 min-w-9 rounded-lg border px-2 font-mono text-xs ${nI === n ? "border-[#14171F] bg-[#14171F] text-white" : "border-black/10 bg-white disabled:opacity-35"}`}>{n}</button>
                    ))}
                  </div>
                </div>
                <div className="text-xs">
                  <div className="mb-1.5 text-[#525866]">Final level n_f</div>
                  <div className="flex flex-wrap gap-1.5">
                    {[1, 2, 3].map((n) => (
                      <button key={n} type="button" disabled={n >= nI} onClick={() => setNF(n)} className={`h-8 min-w-9 rounded-lg border px-2 font-mono text-xs ${nF === n ? "border-[#14171F] bg-[#14171F] text-white" : "border-black/10 bg-white disabled:opacity-35"}`}>{n}</button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="rounded-lg border border-black/10 bg-[#F6F5F1] p-2.5"><div className="text-[11px] text-[#767D8C]">Energy ΔE</div><div className="font-mono text-sm font-medium">{dE.toFixed(2)} eV</div></div>
                  <div className="rounded-lg border border-black/10 bg-[#F6F5F1] p-2.5"><div className="text-[11px] text-[#767D8C]">Wavelength λ</div><div className="font-mono text-sm font-medium">{bohrLambda.toFixed(0)} nm</div></div>
                  <div className="col-span-2 rounded-lg border border-black/10 bg-[#F6F5F1] p-2.5"><div className="text-[11px] text-[#767D8C]">Series</div><div className="font-mono text-sm font-medium">{series}</div></div>
                </div>
              </div>
            )}

            {current.id === "buffer" && (
              <div className="mt-3 space-y-4">
                <label className="block text-xs">
                  <div className="mb-1 flex justify-between"><span className="text-[#525866]">Acid pK_a</span><span className="font-mono font-medium">{pKa.toFixed(2)}</span></div>
                  <input type="range" min={2.5} max={8.0} step={0.05} value={pKa} onChange={(e) => setPKa(Number(e.target.value))} className="w-full accent-[#1F57C8]" />
                </label>
                <label className="block text-xs">
                  <div className="mb-1 flex justify-between"><span className="text-[#525866]">Ratio [A⁻] / [HA]</span><span className="font-mono font-medium">{ratio.toFixed(2)}×</span></div>
                  <input type="range" min={-1.5} max={1.5} step={0.05} value={logRatio} onChange={(e) => setLogRatio(Number(e.target.value))} className="w-full accent-[#1F57C8]" />
                </label>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="rounded-lg border border-black/10 bg-[#F6F5F1] p-2.5"><div className="text-[11px] text-[#767D8C]">Solution pH</div><div className="font-mono text-sm font-medium">{pH.toFixed(2)}</div></div>
                  <div className="rounded-lg border border-black/10 bg-[#F6F5F1] p-2.5"><div className="text-[11px] text-[#767D8C]">Buffer zone</div><div className={`font-mono text-sm font-medium ${inZone ? "text-[#157347]" : "text-[#A63226]"}`}>{inZone ? "Effective" : "Outside ±1"}</div></div>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={resetAll}
            className="mt-4 w-fit rounded-lg border border-black/10 bg-white px-3 py-1.5 text-xs font-medium text-[#525866] transition-colors hover:border-black/25 hover:text-[#14171F]"
          >
            Reset defaults
          </button>
        </div>
      </div>
    </section>
  );
}