import PageTransition from '../components/PageTransition'
import TechnologySection from '../components/TechnologySection'

export default function TechnologyPage({ onOpenAccess }) {
  return (
    <PageTransition>
      <TechnologySection onOpenAccess={onOpenAccess} />
    </PageTransition>
  )
}
