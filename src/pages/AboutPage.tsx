import { Link } from 'react-router'
import { PageHeader } from '../components/PageHeader/PageHeader'

export function AboutPage() {
  return (
    <>
      <PageHeader title="About Guint" subtitle="A practical guide for international students in Idaho." />
      <p>
        Guint is general information, not legal or tax advice. Nothing you enter leaves your device.
      </p>
      <p style={{ marginTop: 'var(--space-4)' }}>
        <Link to="/styleguide">Design system preview</Link>
      </p>
    </>
  )
}
