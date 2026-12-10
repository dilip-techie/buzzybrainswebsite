const FONT = 'Manrope,sans-serif';

/** Hero illustration for /engineering-coaching: a live board with a loaded beam,
 * a thermodynamic cycle, a Python cell and an eigenvalue problem. */
export default function EngineeringHeroVisual({
  tag = 'Live · Engineering Class',
  cardSub = 'Timed for your zone',
}: {
  tag?: string;
  cardSub?: string;
} = {}) {
  return (
    <div className="hero-visual-flex">
      <div
        className="board"
        role="img"
        aria-label="Illustration of an engineering class board: a loaded beam, a pressure-volume diagram, Python code and a matrix eigenvalue problem"
      >
        <div className="board-top">
          <div className="board-dots" aria-hidden="true">
            <i style={{ background: '#EF4444' }} />
            <i style={{ background: '#F59E0B' }} />
            <i style={{ background: '#10B981' }} />
          </div>
          <span className="board-tag">{tag}</span>
        </div>
        <svg className="lesson" viewBox="0 0 520 340" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="engBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#16233F" />
              <stop offset="1" stopColor="#0F1B33" />
            </linearGradient>
            <pattern id="engGrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M20 0H0V20" fill="none" stroke="#93C5FD" strokeOpacity="0.07" />
            </pattern>
            <marker id="engArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 0L10 5L0 10z" fill="#FBBF24" />
            </marker>
          </defs>
          <rect width="520" height="340" rx="16" fill="url(#engBg)" />
          <rect width="520" height="340" rx="16" fill="url(#engGrid)" />

          {/* Statics: simply supported beam */}
          <text x="26" y="32" fontFamily={FONT} fontWeight="800" fontSize="12" fill="#93C5FD">STATICS</text>
          <line x1="86" y1="48" x2="86" y2="84" stroke="#FBBF24" strokeWidth="2.5" markerEnd="url(#engArrow)" />
          <text x="94" y="58" fontFamily="monospace" fontSize="11" fill="#FDE68A">P</text>
          {[140, 160, 180, 200].map((x) => (
            <line key={x} x1={x} y1="64" x2={x} y2="84" stroke="#FBBF24" strokeWidth="1.6" markerEnd="url(#engArrow)" />
          ))}
          <line x1="140" y1="64" x2="200" y2="64" stroke="#FBBF24" strokeWidth="1.6" />
          <text x="164" y="56" fontFamily="monospace" fontSize="11" fill="#FDE68A">w</text>
          <rect x="36" y="88" width="196" height="12" rx="3" fill="#60A5FA" />
          <path d="M46 100l-12 20h24z" fill="none" stroke="#E0EAFF" strokeWidth="2" />
          <circle cx="222" cy="110" r="10" fill="none" stroke="#E0EAFF" strokeWidth="2" />
          <line x1="28" y1="122" x2="240" y2="122" stroke="#334155" strokeWidth="2" />
          <text x="26" y="142" fontFamily="monospace" fontSize="11" fill="#BBD3FF">ΣF = 0 · ΣM = 0</text>

          {/* Thermodynamics: P-V cycle */}
          <text x="288" y="32" fontFamily={FONT} fontWeight="800" fontSize="12" fill="#6EE7B7">THERMODYNAMICS</text>
          <path d="M296 44V138H488" fill="none" stroke="#475569" strokeWidth="2" />
          <text x="280" y="52" fontFamily="monospace" fontSize="11" fill="#94A3B8">P</text>
          <text x="478" y="154" fontFamily="monospace" fontSize="11" fill="#94A3B8">V</text>
          <path d="M324 60C356 62 386 76 410 90C432 103 452 112 468 118L450 124C416 120 380 112 356 100C338 90 328 78 324 60Z" fill="#10B981" fillOpacity="0.18" stroke="#34D399" strokeWidth="2.4" />
          {[[324, 60, '1'], [410, 90, '2'], [468, 118, '3'], [356, 100, '4']].map(([x, y, n]) => (
            <g key={String(n)}>
              <circle cx={Number(x)} cy={Number(y)} r="4" fill="#ECFDF5" />
              <text x={Number(x) + 7} y={Number(y) - 6} fontFamily="monospace" fontSize="10" fill="#A7F3D0">{n}</text>
            </g>
          ))}

          {/* Python cell */}
          <rect x="22" y="168" width="290" height="150" rx="10" fill="#0B1120" stroke="#334155" strokeWidth="1.5" />
          <text x="38" y="190" fontFamily={FONT} fontWeight="800" fontSize="12" fill="#C4B5FD">PYTHON FOR ENGINEERS</text>
          <g fontFamily="monospace" fontSize="12">
            <text x="38" y="215" fill="#C4B5FD">import <tspan fill="#E2E8F0">numpy</tspan> as <tspan fill="#E2E8F0">np</tspan></text>
            <text x="38" y="236" fill="#E2E8F0">K = np.array([[<tspan fill="#FBBF24">4</tspan>, <tspan fill="#FBBF24">-2</tspan>],</text>
            <text x="139" y="253" fill="#E2E8F0">[<tspan fill="#FBBF24">-2</tspan>, <tspan fill="#FBBF24">3</tspan>]])</text>
            <text x="38" y="274" fill="#E2E8F0">F = np.array([<tspan fill="#FBBF24">10</tspan>, <tspan fill="#FBBF24">5</tspan>])</text>
            <text x="38" y="295" fill="#E2E8F0">u = np.linalg.solve(K, F)</text>
            <text x="38" y="311" fill="#34D399"># [5.  5.]</text>
          </g>

          {/* Linear algebra */}
          <rect x="328" y="168" width="170" height="150" rx="10" fill="#0B1120" stroke="#334155" strokeWidth="1.5" />
          <text x="344" y="190" fontFamily={FONT} fontWeight="800" fontSize="12" fill="#FDE68A">LINEAR ALGEBRA</text>
          <text x="413" y="224" textAnchor="middle" fontFamily="Georgia,serif" fontStyle="italic" fontSize="22" fill="#fff">A x = λ x</text>
          <path d="M366 242h-8v48h8M460 242h8v48h-8" fill="none" stroke="#BBD3FF" strokeWidth="2" />
          <g fontFamily="monospace" fontSize="14" fill="#E0EAFF" textAnchor="middle">
            <text x="389" y="261">2</text>
            <text x="437" y="261">1</text>
            <text x="389" y="283">1</text>
            <text x="437" y="283">2</text>
          </g>
          <text x="413" y="309" textAnchor="middle" fontFamily="monospace" fontSize="12" fill="#34D399">λ = 1, 3</text>
        </svg>
      </div>

      <div className="float-card float-card-highlight fc-1">
        <span className="fc-icon" style={{ background: 'linear-gradient(135deg,#059669,#10B981)' }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </span>
        <div>
          <b>Your Syllabus</b>
          <small>Matched to your university</small>
        </div>
      </div>
      <div className="float-card float-card-highlight fc-3">
        <span className="fc-icon" style={{ background: 'linear-gradient(135deg,#B45309,#F59E0B)' }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
        </span>
        <div>
          <b>Live Online</b>
          <small>{cardSub}</small>
        </div>
      </div>
    </div>
  );
}
