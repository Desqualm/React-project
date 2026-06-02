import type { Product } from '../types'

type Props = {
  product: Product
  onDelete: (id: number) => void
}

function ProductCard({ product, onDelete }: Props) {
  return (
    <div className="card">
      <img
        className="card-image"
        src={product.thumbnail}
        alt={product.title}
        onError={(e) => {
          e.currentTarget.src =
            'https://via.placeholder.com/200x200?text=Brak+zdjecia'
        }}
      />

      <div className="card-body">
        <h3 className="card-title">{product.title}</h3>
        <p className="card-category">{product.category}</p>

        <div className="card-row">
          <span className="card-price">${product.price.toFixed(2)}</span>
          <span className="card-rating">★ {product.rating.toFixed(1)}</span>
        </div>

        <button
          className="btn btn-danger"
          onClick={() => onDelete(product.id)}
        >
          Usuń
        </button>
      </div>
    </div>
  )
}

export default ProductCard
