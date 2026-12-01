import type { CSSProperties, ReactNode } from 'react'
import type { ServiceId } from '../data/services'
import { useInView } from '../hooks'
import { useI18n } from '../i18n'

/**
 * Hand-built illustrations, one per service. Solid fills and hairlines only.
 * Content assembles in sequence the first time the panel scrolls into view.
 */
const P = '#904C77'
const PS = '#F3E8EF'
const INK = '#29232A'
const MUTED = '#8E868D'
const LINE = '#E7DFE5'
const W = '#FFFFFF'
const IV = '#F8F5F0'

const d = (ms: number) => ({ ['--d' as string]: `${ms}ms` }) as CSSProperties

function Svg({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 560 400" direction="ltr" className="block h-full w-full" preserveAspectRatio="xMidYMid meet" focusable="false">
      {children}
    </svg>
  )
}

function Label({ x, y, children, fill = INK, size = 14, weight = 500, anchor = 'start' as const }: {
  x: number; y: number; children: ReactNode; fill?: string; size?: number; weight?: number; anchor?: 'start' | 'middle' | 'end'
}) {
  return (
    <text x={x} y={y} fill={fill} fontSize={size} fontWeight={weight} textAnchor={anchor} letterSpacing="-0.01em">
      {children}
    </text>
  )
}

/* Tech as a Service — an architecture that assembles from the foundation up. */
function Architecture() {
  const v = useI18n().t.visuals.taas
  const layers = [
    { y: 92, title: v.interface, meta: v.interfaceMeta, delay: 520 },
    { y: 172, title: v.services, meta: v.servicesMeta, delay: 300 },
    { y: 252, title: v.infra, meta: v.infraMeta, delay: 80, dark: true },
  ]
  return (
    <Svg>
      <g className="anim" style={d(0)}>
        <Label x={56} y={60} size={13} fill={MUTED} weight={400}>{v.product}</Label>
      </g>
      {layers.map((l) => (
        <g key={l.y} className="anim" style={d(l.delay)}>
          <rect x={56} y={l.y} width={340} height={60} rx={14} fill={l.dark ? P : W} stroke={l.dark ? P : LINE} />
          <Label x={80} y={l.y + 36} size={16} fill={l.dark ? W : INK}>{l.title}</Label>
          <Label x={372} y={l.y + 36} size={13} weight={400} anchor="end" fill={l.dark ? '#EAD7E3' : MUTED}>{l.meta}</Label>
        </g>
      ))}
      {/* connectors between layers */}
      <path className="draw" style={d(700)} pathLength={1} d="M226 152 V172" stroke={MUTED} strokeWidth={1.5} fill="none" />
      <path className="draw" style={d(800)} pathLength={1} d="M226 232 V252" stroke={MUTED} strokeWidth={1.5} fill="none" />

      {/* delivery track */}
      <path className="draw" style={d(900)} pathLength={1} d="M452 282 V122" stroke={LINE} strokeWidth={2} fill="none" />
      {[282, 202, 122].map((y, i) => (
        <circle key={y} className="anim anim-pop" style={d(1000 + i * 180)} cx={452} cy={y} r={7} fill={i === 2 ? P : W} stroke={P} strokeWidth={2} />
      ))}
      <g className="anim" style={d(1600)}>
        <rect x={408} y={70} width={90} height={28} rx={14} fill={PS} />
        <Label x={453} y={89} size={12} fill={P} anchor="middle">{v.shipped}</Label>
      </g>
      <g className="anim" style={d(1100)}>
        <Label x={470} y={287} size={12} weight={400} fill={MUTED}>{v.build}</Label>
        <Label x={470} y={207} size={12} weight={400} fill={MUTED}>{v.test}</Label>
      </g>
    </Svg>
  )
}

/* Hire Staff — a team roster with a new specialist joining. */
function Roster() {
  const v = useI18n().t.visuals.staff
  const rows = ['BE', 'OL', 'QA'].map((i, idx) => ({ i, role: v.roles[idx], status: v.embedded }))
  return (
    <Svg>
      <g className="anim" style={d(0)}>
        <Label x={64} y={62} size={13} weight={400} fill={MUTED}>{v.team}</Label>
        <Label x={496} y={62} size={13} weight={400} fill={MUTED} anchor="end">{v.managed}</Label>
      </g>
      {rows.map((r, idx) => {
        const y = 84 + idx * 66
        return (
          <g key={r.i} className="anim anim-x" style={d(150 + idx * 160)}>
            <rect x={56} y={y} width={448} height={54} rx={14} fill={W} stroke={LINE} />
            <circle cx={88} cy={y + 27} r={16} fill={IV} stroke={LINE} />
            <Label x={88} y={y + 31.5} size={11} anchor="middle">{r.i}</Label>
            <Label x={116} y={y + 32} size={15}>{r.role}</Label>
            <circle cx={410} cy={y + 27} r={3.5} fill={P} />
            <Label x={420} y={y + 31.5} size={12} weight={400} fill={MUTED}>{r.status}</Label>
          </g>
        )
      })}
      <g className="anim anim-x" style={d(780)}>
        <rect x={56} y={282} width={448} height={58} rx={14} fill={P} />
        <circle cx={88} cy={311} r={16} fill={W} />
        <Label x={88} y={315.5} size={11} anchor="middle" fill={P}>PD</Label>
        <Label x={116} y={316} size={15} fill={W}>{v.newRole}</Label>
        <rect x={398} y={298} width={90} height={26} rx={13} fill={W} />
        <Label x={443} y={315.5} size={12} anchor="middle" fill={P}>{v.joining}</Label>
      </g>
    </Svg>
  )
}

/* Automation — process first, automation where it fits, a person where it matters. */
function Flow() {
  const v = useI18n().t.visuals.automation
  const main = 'M120 160 H210 M330 160 H410'
  return (
    <Svg>
      <g className="anim" style={d(0)}>
        <rect x={170} y={48} width={220} height={30} rx={15} fill={PS} />
        <Label x={280} y={68} size={12.5} fill={P} anchor="middle">{v.badge}</Label>
      </g>

      <path className="draw" style={d(500)} pathLength={1} d={main} stroke={MUTED} strokeWidth={1.5} fill="none" />
      <path className="draw" style={d(1000)} pathLength={1} d="M270 192 V268 H398" stroke={LINE} strokeWidth={1.5} strokeDasharray="4 5" fill="none" />

      {[
        { x: 24, title: v.request, meta: v.requestMeta, delay: 100 },
        { x: 210, title: v.understand, meta: v.understandMeta, delay: 300 },
        { x: 410, title: v.automate, meta: v.automateMeta, delay: 650, dark: true },
      ].map((n) => (
        <g key={n.x} className="anim anim-pop" style={d(n.delay)}>
          <rect x={n.x} y={128} width={n.x === 210 ? 120 : 126} height={64} rx={16} fill={n.dark ? P : W} stroke={n.dark ? P : LINE} />
          <Label x={n.x + 18} y={156} size={15} fill={n.dark ? W : INK}>{n.title}</Label>
          <Label x={n.x + 18} y={176} size={12} weight={400} fill={n.dark ? '#EAD7E3' : MUTED}>{n.meta}</Label>
        </g>
      ))}
      <g className="anim anim-pop" style={d(1200)}>
        <rect x={398} y={242} width={150} height={52} rx={16} fill={W} stroke={LINE} />
        <circle cx={416} cy={268} r={4} fill={P} />
        <Label x={428} y={272.5} size={13}>{v.human}</Label>
      </g>

      <circle className="travel" r={6} fill={P} style={{ offsetPath: `path('M120 160 H410')` }} />

      <g className="anim" style={d(1400)}>
        <Label x={24} y={350} size={13} weight={400} fill={MUTED}>{v.caption}</Label>
      </g>
    </Svg>
  )
}

const map: Record<ServiceId, () => JSX.Element> = { taas: Architecture, staff: Roster, automation: Flow }

export function ServiceVisual({ id, className = '' }: { id: ServiceId; className?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const V = map[id]
  return (
    <div ref={ref} data-in={inView} aria-hidden className={`relative overflow-hidden ${className}`}>
      <V />
    </div>
  )
}
