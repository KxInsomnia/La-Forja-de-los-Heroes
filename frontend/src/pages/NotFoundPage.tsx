import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="not-found">
      <p className="not-found__code">404</p>
      <h1 className="not-found__title">Este acto no existe</h1>
      <p className="not-found__desc">
        El número que buscas se salió del circo o nunca estuvo en el cartel.
      </p>
      <Link className="not-found__link" to="/">
        Volver a la pista
      </Link>
    </div>
  )
}
