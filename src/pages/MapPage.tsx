import { PageHeader } from '../components/PageHeader/PageHeader'
import { Card } from '../components/Card/Card'
import { LineBadge } from '../components/LineBadge/LineBadge'
import { LINES } from '../data/lines'

// Placeholder: the real transit map comes in a later chunk.
export function MapPage() {
  return (
    <>
      <PageHeader title="Your Idaho map" subtitle="Everyday essentials, one stop at a time." />
      <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
        {LINES.map((line) => (
          <Card key={line.id} accent={line.id}>
            <LineBadge line={line.id} />
            <p style={{ marginTop: 'var(--space-2)' }}>{line.tagline}</p>
          </Card>
        ))}
      </div>
    </>
  )
}
