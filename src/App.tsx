import { Hero } from './components/Hero'
import { WhyJoin } from './components/WhyJoin'
import { FaculteitKiezer } from './components/FaculteitKiezer'
import { FaculteitSectie } from './components/FaculteitSectie'
import { Afsluiting } from './components/Afsluiting'
import { Footer } from './components/Footer'
import { useData } from './hooks/useData'

export default function App() {
  const { faculteiten, studieverenigingen, loading } = useData()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fafafa]">
        <div className="w-8 h-8 border-4 border-gray-200 border-t-violet-500 rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <main>
      <Hero />
      <WhyJoin />
      <FaculteitKiezer faculteiten={faculteiten} studieverenigingen={studieverenigingen} />
      {faculteiten.map(fac => (
        <FaculteitSectie
          key={fac.id}
          faculteit={fac}
          studieverenigingen={studieverenigingen}
        />
      ))}
      <Afsluiting />
      <Footer />
    </main>
  )
}
