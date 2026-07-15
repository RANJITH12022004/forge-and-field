import { Nav } from './components/Nav'
import { Hero } from './components/sections/Hero'
import { Statement } from './components/sections/Statement'
import { WhatWeDo } from './components/sections/WhatWeDo'
import { ClientWork } from './components/sections/ClientWork'
import { Contact } from './components/sections/Contact'
import { Footer } from './components/sections/Footer'
import { registerGsap } from './lib/gsapSetup'

registerGsap()

export default function App() {
  return (
    <div className="min-h-screen bg-obsidian text-pure-white antialiased">
      <Nav />
      <main>
        <Hero />
        <Statement />
        <WhatWeDo />
        <ClientWork />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
