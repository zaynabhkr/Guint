// The three "transit lines" of the guide map. Stops are added in a later chunk.

export type LineId = 'settle' | 'money' | 'work'

export interface Line {
  id: LineId
  name: string
  tagline: string
}

export const LINES: Line[] = [
  { id: 'settle', name: 'Settle In', tagline: 'Phone, bank, SSN, housing, ID, health' },
  { id: 'money', name: 'Money', tagline: 'Taxes, credit, student discounts' },
  { id: 'work', name: 'Work', tagline: 'CPT, OPT and STEM OPT timelines' },
]

export const lineById = (id: LineId): Line => LINES.find((l) => l.id === id)!
