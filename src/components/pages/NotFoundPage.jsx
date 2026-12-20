import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <div className="rounded-panel border border-line bg-panel p-8 text-center">
      <h1 className="text-2xl font-bold text-ink">Page not found</h1>
      <p className="mt-2 text-body">This address does not match any page on the site.</p>
      <Link to="/" className="mt-5 inline-block rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-chip-ink">
        Go to the home page
      </Link>
    </div>
  )
}
