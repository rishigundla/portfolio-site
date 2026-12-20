import { Link } from 'react-router'
import { buttonPrimary, card } from '../ui'

export default function NotFoundPage() {
  return (
    <div className="bg-gradient-to-b from-tint to-white px-5 pb-24 pt-32">
      <div className={`${card} mx-auto max-w-xl p-10 text-center`}>
        <h1 className="text-3xl font-extrabold tracking-tight text-ink">Page not found</h1>
        <p className="mt-3 text-body">This address does not match any page on the site.</p>
        <Link to="/" className={`${buttonPrimary} mt-6`}>Go to the home page</Link>
      </div>
    </div>
  )
}
