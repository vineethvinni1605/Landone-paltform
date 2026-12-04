import Navbar from './components/layout/Navbar'
import Hero from './components/home/Hero'

function App() {
  return (
    <div className="min-h-screen bg-brand-ivory">

      <Navbar />

      <main>
        <Hero />

        <section
          id="about"
          className="mx-auto max-w-7xl scroll-mt-40 px-6 py-20 text-center"
        >
          <p className="mb-3 text-sm font-semibold tracking-widest text-brand-emerald">
            BUILT FOR MAHABUBNAGAR
          </p>

          <h2 className="text-3xl font-bold text-brand-forest md:text-4xl">
            A smarter way to own land
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-brand-muted">
            LandOne is being developed to bring land discovery,
            property verification, flexible purchase options
            and registration assistance together in one place.
          </p>
        </section>
      </main>

      <footer className="bg-brand-forest px-6 py-10 text-center text-white">
        <h2 className="text-2xl font-bold text-brand-gold">
          LandOne
        </h2>

        <p className="mt-2 text-sm text-green-100">
          Discover. Verify. Finance. Own.
        </p>

        <p className="mt-5 text-sm text-green-100">
          Mahabubnagar, Telangana, India
        </p>

        <p className="mt-4 text-xs text-green-100/70">
          Development preview. Services coming soon.
        </p>

        <p className="mt-4 text-xs text-green-100/70">
          © {new Date().getFullYear()} LandOne.
          All rights reserved.
        </p>
      </footer>

    </div>
  )
}

export default App
