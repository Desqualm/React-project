import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Product } from '../types'

type Props = {
  onAdd: (product: Product) => void
}

function ProductForm({ onAdd }: Props) {
  const [title, setTitle] = useState('')
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState('')
  const [rating, setRating] = useState('')
  const [thumbnail, setThumbnail] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()

    if (!title.trim()) {
      setError('Tytuł jest wymagany')
      return
    }

    const priceNum = parseFloat(price)
    if (isNaN(priceNum) || priceNum < 0) {
      setError('Cena musi być liczbą >= 0')
      return
    }

    const ratingNum = parseFloat(rating)
    if (rating !== '' && (isNaN(ratingNum) || ratingNum < 0 || ratingNum > 5)) {
      setError('Rating musi być liczbą od 0 do 5')
      return
    }

    const newProduct: Product = {
      id: Date.now(),
      title: title.trim(),
      price: priceNum,
      category: category.trim() || 'inne',
      rating: rating === '' ? 0 : ratingNum,
      thumbnail:
        thumbnail.trim() ||
        'https://via.placeholder.com/200x200?text=Brak+zdjecia',
    }

    onAdd(newProduct)

    setTitle('')
    setPrice('')
    setCategory('')
    setRating('')
    setThumbnail('')
    setError('')
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2 className="form-title">Dodaj nowy produkt</h2>

      <div className="form-grid">
        <input
          className="input"
          type="text"
          placeholder="Tytuł *"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="input"
          type="number"
          step="0.01"
          placeholder="Cena *"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          className="input"
          type="text"
          placeholder="Kategoria"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          className="input"
          type="number"
          step="0.1"
          min="0"
          max="5"
          placeholder="Rating (0-5)"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        />

        <input
          className="input input-wide"
          type="text"
          placeholder="URL zdjęcia"
          value={thumbnail}
          onChange={(e) => setThumbnail(e.target.value)}
        />
      </div>

      {error && <p className="form-error">{error}</p>}

      <button type="submit" className="btn btn-primary">
        Dodaj produkt
      </button>
    </form>
  )
}

export default ProductForm
