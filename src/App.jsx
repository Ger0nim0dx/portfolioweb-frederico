import Navbar from './components/navigation/Navbar'
import Page from './layout/Page'
import CVPage from './components/cv/CVPage'
import MotivationLetter from './components/letter/MotivationLetter'

import Hero from './components/sections/Hero/Hero'
import Knowledge from './components/sections/Knowledge/Knowledge'
import Manifesto from './components/sections/Manifesto/Manifesto'
import Culture from './components/sections/Culture/Culture'
import Gastronomy from './components/sections/Gastronomy/Gastronomy'
import Technology from './components/sections/Technology/Technology'
import Projects from './components/sections/Projects/Projects'
import Timeline from './components/sections/Timeline/Timeline'
import Future from './components/sections/Future/Future'

function Portfolio() {
  return (
    <>
      <Navbar />

      <Page>
        <Hero />
        <Knowledge />
        <Manifesto />
        <Culture />
        <Gastronomy />
        <Technology />
        <Projects />
        <Timeline />
        <Future />
      </Page>
    </>
  )
}

export default function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'

  if (currentPath === '/cv') {
    return <CVPage />
  }

  if (currentPath === '/carta') {
    return <MotivationLetter />
  }

  return <Portfolio />
}