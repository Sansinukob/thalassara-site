export default function App() {
  return (
    <div className="bg-gradient-to-b from-gray-900 to-black text-white font-sans">
      {/* Hero Section */}
      <section className="h-screen flex flex-col justify-center items-center text-center">
        <img src="/planet.png" alt="Planet Thalassara" className="w-1/3 mb-6" />
        <h1 className="text-5xl font-bold">Thalassara</h1>
        <p className="text-xl mt-4">A world of unique civilizations, cultures, and morality</p>
      </section>

      {/* Overview */}
      <section className="py-20 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">World Overview</h2>
        <p className="text-lg">Placeholder text describing Thalassara...</p>
      </section>

      {/* Civilizations */}
      <section className="py-20 bg-gray-800">
        <h2 className="text-3xl font-bold text-center mb-12">Civilizations</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="p-6 bg-gray-700 rounded-xl shadow-lg">Placeholder civilization 1</div>
          <div className="p-6 bg-gray-700 rounded-xl shadow-lg">Placeholder civilization 2</div>
          <div className="p-6 bg-gray-700 rounded-xl shadow-lg">Placeholder civilization 3</div>
        </div>
      </section>

      {/* Culture */}
      <section className="py-20 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">Culture</h2>
        <p className="text-lg">Placeholder cultural description...</p>
      </section>

      {/* Morality */}
      <section className="py-20 bg-gray-800 text-center">
        <h2 className="text-3xl font-bold mb-4">Morality</h2>
        <p className="text-lg">Placeholder morality section...</p>
      </section>

      {/* Artifacts */}
      <section className="py-20 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">Artifacts</h2>
        <p className="text-lg">Placeholder artifacts description...</p>
      </section>

      {/* Footer */}
      <footer className="py-12 text-center bg-gray-900 text-gray-400">
        <p>© 2025 Thalassara World Project</p>
      </footer>
    </div>
  );
}
