import { useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ProblemSection } from './components/ProblemSection'
import { OpenLoopsMapSection } from './components/OpenLoopsMapSection'
import { MemoPrototypeSection } from './components/MemoPrototypeSection'
import { SevenDayTrustPath } from './components/SevenDayTrustPath'

import { MetricsSignalsSection } from './components/MetricsSignalsSection'
import { ContactDrawer } from './components/ContactDrawer'

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <div className="bg-ink min-h-screen text-cream">
      <Header onOpenDrawer={() => setDrawerOpen(true)} />
      <main>
        <Hero />
        <ProblemSection />
        <OpenLoopsMapSection />
        <MemoPrototypeSection />
        <SevenDayTrustPath />
        <MetricsSignalsSection />
      </main>
      <ContactDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </div>
  )
}
