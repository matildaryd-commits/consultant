export const metadata = {
  title: 'Page not found · Matilda Rydow',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <main className="page not-found">
      <h1>Page not found</h1>
      <p>
        This page no longer exists. <a href="/">Go to matildarydow.com</a>
      </p>
    </main>
  )
}
