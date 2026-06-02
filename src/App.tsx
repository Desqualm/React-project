import { useEffect, useState } from 'react'
import type { Product } from './types'
import ProductCard from './components/ProductCard'
import ProductForm from './components/ProductForm'
import Pagination from './components/Pagination'
import './App.css'

const PRODUCTS_PER_PAGE = 10

function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=0')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Błąd pobierania danych')
        }
        return res.json()
      })
      .then((data) => {
        const mapped: Product[] = data.products.map((p: Product) => ({
          id: p.id,
          title: p.title,
          price: p.price,
          category: p.category,
          rating: p.rating,
          thumbnail: p.thumbnail,
        }))
        setProducts(mapped)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  const totalPages = Math.ceil(products.length / PRODUCTS_PER_PAGE)
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE
  const endIndex = startIndex + PRODUCTS_PER_PAGE
  const productsOnPage = products.slice(startIndex, endIndex)

  const displayFrom = products.length === 0 ? 0 : startIndex + 1
  const displayTo = Math.min(endIndex, products.length)

  function handleAdd(newProduct: Product) {
    setProducts([newProduct, ...products])
    setCurrentPage(1)
  }

  function handleDelete(id: number) {
    if (!window.confirm('Czy na pewno chcesz usunąć ten produkt?')) {
      return
    }

    const updated = products.filter((p) => p.id !== id)
    setProducts(updated)

    const newTotalPages = Math.ceil(updated.length / PRODUCTS_PER_PAGE)
    if (currentPage > newTotalPages && newTotalPages > 0) {
      setCurrentPage(newTotalPages)
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Lista produktów</h1>
      </header>

      <main className="container">
        <ProductForm onAdd={handleAdd} />

        {loading && <p className="info">Ładowanie produktów...</p>}
        {error && <p className="info info-error">Błąd: {error}</p>}

        {!loading && !error && (
          <>
            <p className="info">
              Wyświetlono <strong>{displayFrom}-{displayTo}</strong> z{' '}
              <strong>{products.length}</strong> produktów
            </p>

            <div className="grid">
              {productsOnPage.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onDelete={handleDelete}
                />
              ))}
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </main>
    </div>
  )
}

export default App
