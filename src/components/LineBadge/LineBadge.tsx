import { lineById, type LineId } from '../../data/lines'
import styles from './LineBadge.module.css'

/** A colored pill with the line's name, like a transit route sign. */
export function LineBadge({ line }: { line: LineId }) {
  return <span className={`${styles.badge} ${styles[line]}`}>{lineById(line).name}</span>
}
