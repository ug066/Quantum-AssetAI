import Seo from '../components/Seo.jsx'
import Button from '../components/Button.jsx'

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page Not Found | Quantum Asset Ai"
        description="The page you are looking for is not here. Head back to the Quantum Asset Ai homepage."
      />
      <section className="section" style={{ paddingTop: '170px' }}>
        <div className="container">
          <div className="thank-card">
            <h1 style={{ fontSize: '2rem' }}>Page Not Found</h1>
            <p className="lead lead-muted mt-3">
              The page you are looking for doesn't exist or has moved.
            </p>
            <div className="mt-4">
              <Button to="/" icon>Back To Home</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
