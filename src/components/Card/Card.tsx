import type { HTMLAttributes } from 'react'
import styles from './Card.module.css'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Optional colored band on the left, e.g. the stop's line color. */
  accent?: 'settle' | 'money' | 'work'
}

export function Card({ accent, className, ...rest }: CardProps) {
  const classes = [styles.card, accent && styles[accent], className].filter(Boolean).join(' ')
  return <div className={classes} {...rest} />
}
