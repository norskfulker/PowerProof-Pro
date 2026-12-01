import { createContext, useContext } from 'react'
import type { ServiceId } from './data/services'

export interface SiteActions {
  /** Opens the Cal.com booking dialog, optionally noting which service the visitor came from. */
  openBooking: (serviceId?: ServiceId) => void
}

export const SiteContext = createContext<SiteActions>({ openBooking: () => {} })
export const useSite = () => useContext(SiteContext)
