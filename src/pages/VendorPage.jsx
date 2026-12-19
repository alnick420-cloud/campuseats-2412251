import { Link, useParams, useSearchParams } from 'react-router'
import { useMemo } from 'react'
import { getCategories, filterMenuByCategory } from '../features.js'
import { useVendor } from '../hooks/useVendor.js'
import MenuList from '../components/MenuList.jsx'
import CategoryFilter from '../components/CategoryFilter.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function VendorPage() {
  const { id } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()

  //TODO 2 
  const { vendor, menu, loading, error } = useVendor(id)

  const requested = searchParams.get('cat') ?? 'All'
  const categories = useMemo(() => getCategories(menu), [menu])
  const activeCategory = categories.includes(requested) ? requested: 'All'

  //Week 6 personal feature: a category runs a where() query, meaning 'All' reuses the full live menu
  const visibleItems = useMemo( 
    () => (activeCategory === 'All' ? menu : filterMenuByCategory(menu, activeCategory)),
  [menu, activeCategory])

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()}/>
  if (!vendor) {
    return (
      <div className="card">
        <p>Vendor not found</p>
        <Link to="/">Back to vendors</Link>
      </div>
    )
  }

  function handleCategoryClick(category) {
    if (category == 'All') setSearchParams({})
    else setSearchParams({ cat: category })
  }

  const items = visibleItems.map((item) => ({ 
    ...item,
    vendorName: vendor.name,
    vendorOwnerUid: vendor.ownerUid ?? null,
  }))

  return (
    <section>
      <p><Link to="/">to All vendors</Link></p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">{vendor.location} . {vendor.openHours}</p>

      <CategoryFilter
        categories={categories}
        activeCategory={activeCategory}
        onChange={handleCategoryClick}
      />

      {filtered.error && (
        <ErrorMessage message={filtered.error} onRetry={() => window.location.reload()}/>
      )}

      {filtered.loading && activeCategory !== 'All' ? (
        <Loading />
      ) : (
        <MenuList items={items}/>
      )}
    </section>
  )
}

export default VendorPage

