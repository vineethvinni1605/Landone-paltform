import {
  ArrowRight,
  MapPin,
  ShieldCheck,
  Wallet,
  FileCheck,
} from 'lucide-react'

import PropertySearch from './PropertySearch'

const features = [
  {
    icon: ShieldCheck,
    label: 'Property verification',
  },
  {
    icon: Wallet,
    label: 'Flexible purchase options',
  },
  {
    icon: FileCheck,
    label: 'Registration assistance',
  },
]

export default function Hero() {
  return (
    <>

      <section
        id="home"
        className="relative scroll-mt-32 overflow-hidden bg-brand-forest text-white"
      >

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/hero-landscape.svg')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#092b20] via-[#123c2c]/90 to-[#123c2c]/40" />

        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-20 md:px-8 md:pt-28">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-brand-gold">
            <MapPin size={16} />
            Mahabubnagar, Telangana
          </div>

          <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-brand-gold">
            A NEW WAY TO OWN LAND
          </p>

          <h1 className="max-w-4xl text-5xl font-bold leading-[1.12] tracking-tight md:text-7xl">

            Your land.
            <span className="block text-brand-gold">
              Your legacy.
            </span>
            Your next opportunity.

          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-green-50/90 md:text-xl">
            Discover land opportunities across Mahabubnagar.
            Explore property locations, flexible purchase
            options and a simpler path to ownership.
          </p>

          <p
            lang="te"
            className="mt-5 text-xl font-medium text-brand-gold"
          >
            మీ భూమి. మీ భవిష్యత్తు.
          </p>

          <a
            href="#search"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-brand-gold px-6 py-4 font-semibold text-brand-forest transition-colors hover:bg-white"
          >
            Find your land
            <ArrowRight size={20} />
          </a>

          <div className="mt-12">
            <PropertySearch />
          </div>

        </div>
      </section>

      <section
        aria-label="Planned platform services"
        className="border-b border-gray-200 bg-white"
      >
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-7 sm:grid-cols-3">

          {features.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center justify-center gap-3"
            >
              <div className="rounded-xl bg-green-50 p-3">
                <Icon
                  size={25}
                  className="text-brand-emerald"
                />
              </div>
              <div>
                <p className="font-semibold text-brand-forest">
                  {label}
                </p>
                <p className="text-xs text-gray-500">
                  Planned service
                </p>
              </div>
            </div>
          ))}

        </div>
      </section>

    </>
  )
}
