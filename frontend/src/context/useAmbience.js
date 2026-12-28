import { createContext, useContext } from 'react'

export const AmbienceContext = createContext({
  mode: 'auto',
  manualValue: 0,
  setManual: () => {},
  resetAuto: () => {},
})

export function useAmbience() {
  return useContext(AmbienceContext)
}
