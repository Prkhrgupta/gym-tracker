import { useState } from 'react'
import { Search, X, Plus, Loader } from 'lucide-react'

async function searchFood(query) {
  const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&action=process&json=1&page_size=8&fields=product_name,nutriments`
  const res = await fetch(url)
  const data = await res.json()
  return (data.products || []).filter(p => p.product_name?.trim())
}

export default function FoodSearch({ onSelect }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [searched, setSearched] = useState(false)

  async function handleSearch(e) {
    e.preventDefault()
    if (!query.trim()) return
    setLoading(true)
    setError(null)
    setResults([])
    try {
      const products = await searchFood(query)
      setResults(products)
      setSearched(true)
    } catch {
      setError('Search failed. Check your connection.')
    } finally {
      setLoading(false)
    }
  }

  function handleSelect(product) {
    const cal = Math.round(
      product.nutriments?.['energy-kcal_100g'] ||
      product.nutriments?.['energy-kcal'] ||
      (product.nutriments?.['energy_100g'] || 0) / 4.184
    )
    const protein = +(product.nutriments?.proteins_100g || 0).toFixed(1)
    onSelect({ name: product.product_name, cal, protein })
    setQuery('')
    setResults([])
    setSearched(false)
  }

  function clear() {
    setQuery('')
    setResults([])
    setSearched(false)
    setError(null)
  }

  return (
    <div className="space-y-2">
      <form onSubmit={handleSearch} className="flex gap-2">
        <div className="flex-1 relative">
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search food database..."
            className="w-full bg-gray-700 text-white text-sm rounded-xl px-3 py-2 pr-8 outline-none focus:ring-1 focus:ring-orange-500"
          />
          {query && (
            <button type="button" onClick={clear} className="absolute right-2 top-2.5 text-gray-500 hover:text-white">
              <X size={14} />
            </button>
          )}
        </div>
        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="bg-orange-600 text-white px-3 py-2 rounded-xl hover:bg-orange-700 disabled:opacity-40 flex items-center"
        >
          {loading ? <Loader size={16} className="animate-spin" /> : <Search size={16} />}
        </button>
      </form>

      {error && <p className="text-xs text-red-400">{error}</p>}

      {results.length > 0 && (
        <div className="space-y-1 max-h-52 overflow-y-auto rounded-xl">
          <p className="text-xs text-gray-500 px-1">Tap a result to pre-fill the form below</p>
          {results.map((p, i) => {
            const cal = Math.round(p.nutriments?.['energy-kcal_100g'] || p.nutriments?.['energy-kcal'] || 0)
            const protein = +(p.nutriments?.proteins_100g || 0).toFixed(1)
            return (
              <button
                key={i}
                onClick={() => handleSelect(p)}
                className="w-full flex items-center gap-2 bg-gray-700 hover:bg-gray-600 active:scale-95 rounded-xl px-3 py-2.5 text-left transition-all"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white truncate">{p.product_name}</p>
                  <p className="text-xs text-gray-400">
                    {cal > 0 ? `${cal} kcal / 100g` : 'No calorie data'}
                    {protein > 0 ? ` · ${protein}g protein` : ''}
                  </p>
                </div>
                <Plus size={14} className="text-orange-400 shrink-0" />
              </button>
            )
          })}
        </div>
      )}

      {searched && results.length === 0 && !loading && (
        <p className="text-xs text-gray-400">No results found. Try different keywords.</p>
      )}
    </div>
  )
}
