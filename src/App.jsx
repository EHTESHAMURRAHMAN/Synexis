import { Component, Suspense, lazy, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Showroom from './components/Showroom.jsx'
import Audiences from './components/Audiences.jsx'
import Comparison from './components/Comparison.jsx'
import Process from './components/Process.jsx'
import Questions from './components/Questions.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import QuickChat from './chat/QuickChat.jsx'
import './styles/light.css'
import { useSmoothScroll } from './hooks/useSmoothScroll.js'
import { useTheme } from './hooks/useTheme.js'
import { useStageTracking } from './hooks/useStageTracking.js'

const Scene = lazy(() => import('./scene/Scene.jsx'))

class SceneBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

export default function App() {
  const [selected, setSelected] = useState([])
  const [product, setProduct] = useState('wallet')
  const { mode, toggle } = useTheme()
  useStageTracking()
  useSmoothScroll()

  const discuss = (id) => setSelected((list) => (list.includes(id) ? list : [...list, id]))

  return (
    <>
      <a className="skip" href="#services">Skip to services</a>
      <div className="stage" aria-hidden="true">
        <SceneBoundary>
          <Suspense fallback={null}>
            <Scene light={mode === 'light'} />
          </Suspense>
        </SceneBoundary>
      </div>
      <Header mode={mode} onToggleMode={toggle} />
      <main>
        <Hero />
        <Services onDiscuss={discuss} onSelect={setProduct} />
        <Showroom current={product} onSelect={setProduct} onDiscuss={discuss} />
        <Audiences onSelect={setProduct} />
        <Comparison />
        <Process />
        <Questions />
        <Contact selected={selected} onChange={setSelected} />
      </main>
      <Footer />
      <QuickChat onSelect={setProduct} />
    </>
  )
}
