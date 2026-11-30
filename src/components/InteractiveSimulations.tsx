import { useState } from 'react';
import { GRADE_LABEL } from '../config/grade';
import { RotateCcw, Snowflake, Droplets, Wind, Scale } from 'lucide-react';
import { soundFX } from '../utils/sound';

type LabTab = 'pecahan' | 'wujud_benda';

function FractionCircleSVG({
  numerator,
  denominator,
  color,
}: {
  numerator: number;
  denominator: number;
  color: string;
}) {
  const cx = 72;
  const cy = 72;
  const r = 62;

  if (denominator === 1) {
    return (
      <svg viewBox="0 0 144 144" className="w-32 h-32 mx-auto" aria-hidden="true">
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill={numerator > 0 ? color : '#F1F5F9'}
          stroke="#1E293B"
          strokeWidth="2"
        />
      </svg>
    );
  }

  const slices = Array.from({ length: denominator }, (_, idx) => {
    const startAngle = (idx * 2 * Math.PI) / denominator - Math.PI / 2;
    const endAngle = ((idx + 1) * 2 * Math.PI) / denominator - Math.PI / 2;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
    const pathData = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
    const isFilled = idx < numerator;
    return (
      <path
        key={idx}
        d={pathData}
        fill={isFilled ? color : '#F1F5F9'}
        stroke="#1E293B"
        strokeWidth="1.75"
        className="transition-colors duration-150"
      />
    );
  });

  return (
    <svg viewBox="0 0 144 144" className="w-32 h-32 mx-auto" aria-hidden="true">
      {slices}
    </svg>
  );
}

export function InteractiveSimulations() {
  const [activeLab, setActiveLab] = useState<LabTab>('pecahan');

  // Lab 1: Pecahan Senilai state
  const [numA, setNumA] = useState(1);
  const [denA, setDenA] = useState(2);
  const [numB, setNumB] = useState(2);
  const [denB, setDenB] = useState(4);

  // Lab 2: Perubahan Wujud Benda state
  const [temp, setTemp] = useState(25);

  const valA = numA / denA;
  const valB = numB / denB;
  const diff = Math.abs(valA - valB);
  const isEqual = diff < 0.0001;
  const relationSymbol = isEqual ? '=' : valA > valB ? '>' : '<';
  const relationLabel = isEqual
    ? 'Pecahan Senilai (=)'
    : valA > valB
      ? 'Pecahan A Lebih Besar (>)'
      : 'Pecahan A Lebih Kecil (<)';

  const handleDenAChange = (nextDen: number) => {
    setDenA(nextDen);
    if (numA > nextDen) setNumA(nextDen);
  };

  const handleDenBChange = (nextDen: number) => {
    setDenB(nextDen);
    if (numB > nextDen) setNumB(nextDen);
  };

  const applyPreset = (aN: number, aD: number, bN: number, bD: number) => {
    soundFX.click();
    setNumA(aN);
    setDenA(aD);
    setNumB(bN);
    setDenB(bD);
  };

  // Phase calculation for Lab 2
  const matterPhase =
    temp <= 0 ? 'padat' : temp < 100 ? 'cair' : 'gas';

  const phaseMeta = {
    padat: {
      label: 'PADAT (Es Batu)',
      summary: 'Partikel tersusun rapat dan bergetar di tempat. Bentuk dan volume tetap.',
      processNote: 'Di bawah 0°C, air membeku menjadi es.',
      accentClass: 'text-sky-700 bg-sky-50 border-sky-200',
      Icon: Snowflake,
    },
    cair: {
      label: 'CAIR (Air Mengalir)',
      summary: 'Partikel bergerak lebih bebas dan saling bergeser. Mengikuti bentuk wadahnya.',
      processNote: 'Antara 1°C hingga 99°C, es mencair menjadi air.',
      accentClass: 'text-blue-700 bg-blue-50 border-blue-200',
      Icon: Droplets,
    },
    gas: {
      label: 'GAS (Uap Air)',
      summary: 'Partikel bergerak sangat cepat ke segala arah dan memenuhi ruangan.',
      processNote: 'Pada suhu 100°C ke atas, air mendidih dan menguap menjadi gas.',
      accentClass: 'text-amber-700 bg-amber-50 border-amber-200',
      Icon: Wind,
    },
  }[matterPhase];

  const PhaseIcon = phaseMeta.Icon;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-sm font-medium text-slate-500 mb-1">
            Simulasi Interaktif · Matematika & IPAS {GRADE_LABEL}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Lab Eksperimen Mini
          </h1>
        </div>

        {/* Segmented Lab Switcher */}
        <div
          className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start"
          role="tablist"
          aria-label="Pilih Simulasi Lab"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeLab === 'pecahan'}
            onClick={() => {
              soundFX.click();
              setActiveLab('pecahan');
            }}
            className={`px-3.5 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeLab === 'pecahan'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Lab Pecahan Senilai
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeLab === 'wujud_benda'}
            onClick={() => {
              soundFX.click();
              setActiveLab('wujud_benda');
            }}
            className={`px-3.5 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeLab === 'wujud_benda'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Lab Wujud Benda
          </button>
        </div>
      </div>

      {activeLab === 'pecahan' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Stage: Visual Fraction Comparison */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  Perbandingan Visual Pecahan
                </h2>
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                  <Scale className="w-4 h-4 text-blue-600" aria-hidden="true" />
                  <span>{relationLabel}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 items-center py-6">
                {/* Pecahan A */}
                <div className="sm:col-span-2 text-center p-4 bg-slate-50 rounded-xl border border-slate-200/80">
                  <p className="text-xs font-semibold text-slate-500 mb-3">Pecahan A</p>
                  <FractionCircleSVG numerator={numA} denominator={denA} color="#2563EB" />
                  <div className="mt-4 font-mono text-2xl font-bold text-blue-700 tabular-nums">
                    {numA}/{denA}
                  </div>
                  <div className="mt-3 flex h-3 rounded overflow-hidden border border-slate-300 bg-slate-100">
                    {Array.from({ length: denA }, (_, i) => (
                      <div
                        key={i}
                        className={`flex-1 border-r last:border-r-0 border-slate-300 transition-colors ${
                          i < numA ? 'bg-blue-600' : 'bg-slate-100'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Comparison Operator */}
                <div className="sm:col-span-1 flex flex-col items-center justify-center py-2">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center font-mono text-2xl font-bold border ${
                      isEqual
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-slate-100 text-slate-800 border-slate-200'
                    }`}
                    aria-label={relationLabel}
                  >
                    {relationSymbol}
                  </div>
                </div>

                {/* Pecahan B */}
                <div className="sm:col-span-2 text-center p-4 bg-slate-50 rounded-xl border border-slate-200/80">
                  <p className="text-xs font-semibold text-slate-500 mb-3">Pecahan B</p>
                  <FractionCircleSVG numerator={numB} denominator={denB} color="#059669" />
                  <div className="mt-4 font-mono text-2xl font-bold text-emerald-700 tabular-nums">
                    {numB}/{denB}
                  </div>
                  <div className="mt-3 flex h-3 rounded overflow-hidden border border-slate-300 bg-slate-100">
                    {Array.from({ length: denB }, (_, i) => (
                      <div
                        key={i}
                        className={`flex-1 border-r last:border-r-0 border-slate-300 transition-colors ${
                          i < numB ? 'bg-emerald-600' : 'bg-slate-100'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 leading-relaxed">
              <strong className="font-semibold text-slate-900">Konsep Penting:</strong>{' '}
              {isEqual
                ? `Nilai ${numA}/${denA} sama besar dengan ${numB}/${denB} (${Math.round(valA * 100)}%). Keduanya menutup luas lingkaran yang sama!`
                : `Nilai ${numA}/${denA} (${Math.round(valA * 100)}%) ${valA > valB ? 'lebih besar daripada' : 'lebih kecil daripada'} ${numB}/${denB} (${Math.round(valB * 100)}%). Coba geser slider untuk mencari pasangan senilai!`}
            </div>
          </div>

          {/* Right Control Deck */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  Atur Pembilang & Penyebut
                </h2>
                <button
                  type="button"
                  onClick={() => applyPreset(1, 2, 2, 4)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 px-2.5 py-1.5 rounded-md hover:bg-slate-100 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>

              {/* Group A */}
              <div className="space-y-3 pb-4 border-b border-slate-100">
                <p className="text-sm font-semibold text-blue-700">Pecahan A (Biru)</p>
                <label className="block">
                  <div className="flex justify-between text-xs font-medium text-slate-600 mb-1">
                    <span>Pembilang A (Bagian Diwarnai)</span>
                    <span className="font-mono font-bold text-slate-900 tabular-nums">{numA}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={denA}
                    value={numA}
                    onChange={(e) => setNumA(Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                </label>

                <label className="block">
                  <div className="flex justify-between text-xs font-medium text-slate-600 mb-1">
                    <span>Penyebut A (Total Potongan)</span>
                    <span className="font-mono font-bold text-slate-900 tabular-nums">{denA}</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={denA}
                    onChange={(e) => handleDenAChange(Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                </label>
              </div>

              {/* Group B */}
              <div className="space-y-3">
                <p className="text-sm font-semibold text-emerald-700">Pecahan B (Hijau)</p>
                <label className="block">
                  <div className="flex justify-between text-xs font-medium text-slate-600 mb-1">
                    <span>Pembilang B (Bagian Diwarnai)</span>
                    <span className="font-mono font-bold text-slate-900 tabular-nums">{numB}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={denB}
                    value={numB}
                    onChange={(e) => setNumB(Number(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                </label>

                <label className="block">
                  <div className="flex justify-between text-xs font-medium text-slate-600 mb-1">
                    <span>Penyebut B (Total Potongan)</span>
                    <span className="font-mono font-bold text-slate-900 tabular-nums">{denB}</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={denB}
                    onChange={(e) => handleDenBChange(Number(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                </label>
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-500 mb-2">Contoh Cepat untuk Dicoba:</p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => applyPreset(1, 2, 3, 6)}
                  className="px-3 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg transition-colors whitespace-nowrap"
                >
                  1/2 = 3/6
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset(2, 3, 4, 6)}
                  className="px-3 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg transition-colors whitespace-nowrap"
                >
                  2/3 = 4/6
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset(3, 4, 5, 8)}
                  className="px-3 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg transition-colors whitespace-nowrap"
                >
                  3/4 &gt; 5/8
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Lab 2: Perubahan Wujud Benda */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Gelas Ukur & Gerak Partikel Air
              </h2>
              <div className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                {temp}°C
              </div>
            </div>

            {/* Interactive SVG Beaker Stage */}
            <div className="py-6 flex flex-col sm:flex-row items-center justify-center gap-8">
              <svg viewBox="0 0 200 220" className="w-48 h-52 shrink-0" aria-label={`Visualisasi air pada suhu ${temp} derajat Celsius`}>
                {/* Beaker outline */}
                <path
                  d="M 45 30 L 45 190 Q 45 200 55 200 L 145 200 Q 155 200 155 190 L 155 30"
                  fill="#F8FAFC"
                  stroke="#334155"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                {/* Beaker lip */}
                <line x1="38" y1="30" x2="162" y2="30" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />

                {/* Liquid / Ice / Gas visualization */}
                {matterPhase === 'padat' && (
                  <g>
                    <rect x="55" y="128" width="40" height="40" rx="6" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
                    <rect x="102" y="135" width="42" height="42" rx="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
                    <rect x="74" y="152" width="44" height="42" rx="6" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2" />
                    {/* Tightly packed crystal dots */}
                    <circle cx="75" cy="148" r="3" fill="#0369A1" />
                    <circle cx="123" cy="156" r="3" fill="#0369A1" />
                    <circle cx="96" cy="173" r="3" fill="#0369A1" />
                  </g>
                )}

                {matterPhase === 'cair' && (
                  <g>
                    <path
                      d="M 47 115 Q 75 108 100 115 T 153 115 L 153 190 Q 153 198 145 198 L 55 198 Q 47 198 47 190 Z"
                      fill="#93C5FD"
                      opacity="0.85"
                    />
                    {/* Free flowing water particles */}
                    <circle cx="72" cy="145" r="4" fill="#1D4ED8" />
                    <circle cx="115" cy="136" r="4" fill="#1D4ED8" />
                    <circle cx="95" cy="168" r="4" fill="#1D4ED8" />
                    <circle cx="132" cy="174" r="4" fill="#1D4ED8" />
                    <circle cx="66" cy="180" r="4" fill="#1D4ED8" />
                  </g>
                )}

                {matterPhase === 'gas' && (
                  <g>
                    <path
                      d="M 47 158 L 153 158 L 153 190 Q 153 198 145 198 L 55 198 Q 47 198 47 190 Z"
                      fill="#DBEAFE"
                      opacity="0.7"
                    />
                    {/* Rising steam curls and fast gas particles */}
                    <path d="M 75 135 Q 65 110 80 85 T 75 45" fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 4" />
                    <path d="M 105 140 Q 118 110 100 80 T 110 38" fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 4" />
                    <path d="M 130 130 Q 120 100 135 70 T 128 40" fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 4" />
                    <circle cx="72" cy="70" r="4" fill="#B45309" />
                    <circle cx="122" cy="58" r="4" fill="#B45309" />
                    <circle cx="98" cy="105" r="4" fill="#B45309" />
                    <circle cx="136" cy="118" r="4" fill="#B45309" />
                  </g>
                )}

                {/* Measurement ticks */}
                <line x1="46" y1="80" x2="58" y2="80" stroke="#64748B" strokeWidth="2" />
                <line x1="46" y1="120" x2="58" y2="120" stroke="#64748B" strokeWidth="2" />
                <line x1="46" y1="160" x2="58" y2="160" stroke="#64748B" strokeWidth="2" />
              </svg>

              <div className="space-y-4 max-w-sm">
                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm font-bold ${phaseMeta.accentClass}`}>
                  <PhaseIcon className="w-4 h-4" aria-hidden="true" />
                  <span>Wujud: {phaseMeta.label}</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {phaseMeta.summary}
                </p>
                <p className="text-sm font-medium text-slate-900">
                  {phaseMeta.processNote}
                </p>
              </div>
            </div>

            {/* Temperature Scale Reference Bar */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <span>Titik Beku: <strong className="font-mono text-slate-900">0°C</strong></span>
              <span aria-hidden="true">·</span>
              <span>Suhu Ruang: <strong className="font-mono text-slate-900">25°C</strong></span>
              <span aria-hidden="true">·</span>
              <span>Titik Didih: <strong className="font-mono text-slate-900">100°C</strong></span>
            </div>
          </div>

          {/* Right Controls for Lab 2 */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  Pengatur Suhu Pemanas
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    soundFX.click();
                    setTemp(25);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 px-2.5 py-1.5 rounded-md hover:bg-slate-100 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>

              <label className="block">
                <div className="flex justify-between text-sm font-medium text-slate-700 mb-2">
                  <span>Suhu Air (°C)</span>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">{temp}°C</span>
                </div>
                <input
                  type="range"
                  min={-20}
                  max={120}
                  step={5}
                  value={temp}
                  onChange={(e) => setTemp(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-500 font-mono mt-1">
                  <span>-20°C</span>
                  <span>0°C</span>
                  <span>50°C</span>
                  <span>100°C</span>
                  <span>120°C</span>
                </div>
              </label>

              <div className="space-y-2">
                <p className="text-xs font-medium text-slate-500">Pilih Kondisi Suhu Cepat:</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.click();
                      setTemp(-10);
                    }}
                    className="px-3 py-2 text-xs font-semibold bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 rounded-lg transition-colors"
                  >
                    Bekukan (-10°C)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.click();
                      setTemp(25);
                    }}
                    className="px-3 py-2 text-xs font-semibold bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 rounded-lg transition-colors"
                  >
                    Suhu Ruang (25°C)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.click();
                      setTemp(110);
                    }}
                    className="px-3 py-2 text-xs font-semibold bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded-lg transition-colors"
                  >
                    Didihkan (110°C)
                  </button>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs text-slate-700">
              <p className="font-semibold text-slate-900">Ringkasan Perubahan Wujud:</p>
              <p>• <strong>Membeku:</strong> Cair → Padat (melepas panas)</p>
              <p>• <strong>Mencair:</strong> Padat → Cair (menyerap panas)</p>
              <p>• <strong>Menguap:</strong> Cair → Gas (menyerap panas)</p>
              <p>• <strong>Mengembun:</strong> Gas → Cair (melepas panas)</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
