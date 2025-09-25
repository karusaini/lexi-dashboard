import SearchForm from "../components/SearchForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-50">
      <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-20 py-16 space-y-12">
        {/* Header */}
        <header className="text-center space-y-4">
          <h1 className="text-3xl md:text-4xl font-semibold text-center mb-4 text-gray-800">
            District Consumer Court Dashboard
          </h1>
          <p className="text-center text-gray-600 mb-10">
            Search and track cases easily across District Consumer Courts
          </p>
        </header>

        {/* Search Form */}
        <SearchForm />

        {/* Optional footer */}
        <footer className="pt-12 text-center text-xs text-gray-400">
          Powered by Mock Data • Built with Next.js + TypeScript
        </footer>
      </div>
    </main>
  );
}
