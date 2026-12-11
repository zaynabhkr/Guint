import { PageHeader } from '../components/PageHeader/PageHeader'
import { Button } from '../components/Button/Button'
import { Card } from '../components/Card/Card'
import { LineBadge } from '../components/LineBadge/LineBadge'
import { StopDot } from '../components/StopDot/StopDot'
import { LINES } from '../data/lines'

const swatches = ['--color-bg', '--color-ink', '--color-tomato', '--color-sunflower', '--color-cobalt', '--color-pine']
const row = { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)', alignItems: 'center' } as const
const section = { marginTop: 'var(--space-6)', display: 'grid', gap: 'var(--space-3)' } as const

/** Every component and token on one page, for design review. */
export function StyleguidePage() {
  return (
    <>
      <PageHeader title="Design system" subtitle="Idaho sunrise: tokens and components." />

      <section style={section}>
        <h2>Colors</h2>
        <div style={row}>
          {swatches.map((v) => (
            <div key={v} style={{ textAlign: 'center', fontSize: 'var(--text-xs)' }}>
              <div style={{ width: 64, height: 64, borderRadius: 'var(--radius-sm)', border: 'var(--border-bold)', background: `var(${v})` }} />
              {v.replace('--color-', '')}
            </div>
          ))}
        </div>
      </section>

      <section style={section}>
        <h2>Type</h2>
        <p style={{ fontSize: 'var(--text-2xl)', fontWeight: 'var(--weight-display)' }}>Display 40</p>
        <p style={{ fontSize: 'var(--text-xl)', fontWeight: 'var(--weight-display)' }}>Heading 30</p>
        <p style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--weight-strong)' }}>Subheading 22</p>
        <p>Body 17. Open a bank account with your passport, I-20 and proof of address.</p>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-ink-muted)' }}>Small 15, muted</p>
      </section>

      <section style={section}>
        <h2>Lines and stops</h2>
        {LINES.map((line) => (
          <div key={line.id} style={row}>
            <LineBadge line={line.id} />
            <StopDot line={line.id} />
            <StopDot line={line.id} done />
          </div>
        ))}
      </section>

      <section style={section}>
        <h2>Buttons</h2>
        <div style={row}>
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button disabled>Disabled</Button>
        </div>
      </section>

      <section style={section}>
        <h2>Cards</h2>
        <Card>
          <strong>Plain card</strong>
          <p>Used for content blocks.</p>
        </Card>
        <Card accent="settle">
          <LineBadge line="settle" />
          <p style={{ marginTop: 'var(--space-2)' }}>Card with a line accent, used for stops.</p>
        </Card>
      </section>
    </>
  )
}
