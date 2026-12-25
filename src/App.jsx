import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Work } from './components/Work'
import { Experience, Research, Toolkit, Education } from './components/Sections'
import { Contact } from './components/Contact'

export default function App() {
  return (
    <div className="grain relative min-h-screen overflow-x-clip">
      <Nav />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Research />
        <Toolkit />
        <Education />
        <Contact />
      </main>
    </div>
  )
}
