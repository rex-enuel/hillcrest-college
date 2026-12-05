export default function ResultsPage() {
  return (
    <main className="min-h-screen bg-white">
      <section id="portal-results" className="section" aria-labelledby="portal-results-title">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center animate-fade-in-up">
            <svg className="mx-auto h-16 w-16 text-primary mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h1 id="portal-results-title" className="font-display hero-title text-gray-900 mb-4">Student Results Portal</h1>
            <p className="hero-subtitle text-lg text-gray-600 mb-8 max-w-xl mx-auto">
              Online result checking is currently being set up. Please check back later or contact the school administration office.
            </p>
            <div className="space-y-4">
              <a href="/contact" className="btn btn-primary inline-flex">Contact Administration</a>
              <a href="/admissions" className="btn btn-ghost inline-flex">Back to Admissions</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}