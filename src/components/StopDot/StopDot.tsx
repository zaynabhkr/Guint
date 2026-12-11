import type { LineId } from '../../data/lines'
import styles from './StopDot.module.css'

interface StopDotProps {
  line: LineId
  /** Filled in once the student has finished this stop's checklist. */
  done?: boolean
}

/** The circle that marks a stop on a transit line. Decorative: pair it with visible text. */
export function StopDot({ line, done = false }: StopDotProps) {
  return <span aria-hidden="true" className={`${styles.dot} ${styles[line]} ${done ? styles.done : ''}`} />
}
