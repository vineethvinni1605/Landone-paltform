import { useState } from 'react'
import {
  MapPin,
  Search,
  LandPlot,
  Wallet,
} from 'lucide-react'

const modes = ['Buy Land', 'Sell Land', 'Invest'] as const

type SearchMode = typeof modes[number]

export default function PropertySearch() {
  const [mode, setMode] = useState<SearchMode>('Buy Land')
  const [location, setLocation] = useState('')
  const [propertyType, setPropertyType] = useState('All types')
  const [payment, setPayment] = useState('Any payment')
  const [result, setResult] = useState('')

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setResult(
      `${mode} | ${location.trim() || 'Mahabubnagar district'} | ${propertyType} | ${payment}`
    )
  }

  return (
    <div
      id="search"
      className="scroll-mt-40 rounded-2xl bg-white p-5 text-brand-dark shadow-2xl md:p-6"
    >

      <div className="mb-5 flex gap-2 border-b border-gray-200">
        {modes.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={mode === item}
            onClick={() => {
              setMode(item)
              setResult('')
            }}
            className={`border-b-2 px-3 pb-3 text-sm font-semibold transition-colors ${
              mode === item
                ? 'border-brand-emerald text-brand-forest'
                : 'border-transparent text-gray-500'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <form
        onSubmit={handleSearch}
        className="grid gap-4 md:grid-cols-2 xl:grid-cols-[1.4fr_1fr_1fr_auto]"
      >

        <div className="rounded-xl border border-gray-200 p-3">
          <label
            htmlFor="property-location"
            className="mb-2 flex items-center gap-2 text-xs font-semibold text-gray-500"
          >
            <MapPin size={16} className="text-brand-emerald" />
            LOCATION
          </label>

          <input
            id="property-location"
            type="text"
            maxLength={100}
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="Village or mandal"
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        <div className="rounded-xl border border-gray-200 p-3">
          <label
            htmlFor="property-type"
            className="mb-2 flex items-center gap-2 text-xs font-semibold text-gray-500"
          >
            <LandPlot size={16} className="text-brand-emerald" />
            PROPERTY TYPE
          </label>

          <select
            id="property-type"
            value={propertyType}
            onChange={(event) => setPropertyType(event.target.value)}
            className="w-full bg-transparent text-sm"
          >
            <option>All types</option>
            <option>Residential plot</option>
            <option>Agricultural land</option>
            <option>Commercial land</option>
            <option>Open land</option>
          </select>
        </div>

        <div className="rounded-xl border border-gray-200 p-3">
          <label
            htmlFor="payment-type"
            className="mb-2 flex items-center gap-2 text-xs font-semibold text-gray-500"
          >
            <Wallet size={16} className="text-brand-emerald" />
            PAYMENT OPTION
          </label>

          <select
            id="payment-type"
            value={payment}
            onChange={(event) => setPayment(event.target.value)}
            className="w-full bg-transparent text-sm"
          >
            <option>Any payment</option>
            <option>Direct purchase</option>
            <option>EMI purchase</option>
          </select>
        </div>

        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-xl bg-brand-forest px-6 py-4 font-semibold text-white transition-colors hover:bg-brand-emerald"
        >
          <Search size={20} />
          {mode === 'Sell Land' ? 'Get Started' : 'Explore'}
        </button>

      </form>

      {result && (
        <div
          role="status"
          className="mt-4 rounded-lg border border-green-200 bg-green-50 p-4 text-sm"
        >
          <p className="font-semibold text-brand-forest">
            Your preferences
          </p>
          <p className="mt-1">{result}</p>
          <p className="mt-2 text-gray-500">
            Development preview. Live property search
            will be available after database integration.
          </p>
        </div>
      )}

    </div>
  )
}
