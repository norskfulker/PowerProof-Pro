import {
  BarChart3, Boxes, Briefcase, Cloud, Code2, Cpu, Globe2, Handshake, Shuffle, Sparkles,
  UserCheck, Users, Workflow, Wrench, type LucideIcon,
} from 'lucide-react'

export type ServiceId = 'taas' | 'staff' | 'automation'

/** Structure only — all copy lives in `src/i18n/*` under `services[id]`. */
export interface Service {
  id: ServiceId
  /** Anchor id of the service's own section. */
  anchor: string
  icon: LucideIcon
  /** One icon per capability, in the same order as the translated `capabilities` list. */
  capabilityIcons: LucideIcon[]
}

export const services: Service[] = [
  { id: 'taas', anchor: 'taas', icon: Cpu, capabilityIcons: [Code2, Cloud, Boxes, Wrench] },
  { id: 'staff', anchor: 'hire-staff', icon: Users, capabilityIcons: [UserCheck, Briefcase, Globe2, Shuffle] },
  { id: 'automation', anchor: 'automation', icon: Workflow, capabilityIcons: [Workflow, Sparkles, Handshake, BarChart3] },
]
