import React from "react";

function App() {
  return (
    <div className="bg-gray-50 min-h-screen text-gray-900">
      {/* Navbar */}
      <header className="flex justify-between items-center px-8 py-5 bg-white shadow">
        <h1 className="text-2xl font-bold text-blue-600">Finitech</h1>
        <nav className="space-x-6 hidden md:flex">
          <a href="#features" className="hover:text-blue-600">Features</a>
          <a href="#about" className="hover:text-blue-600">About</a>
          <a href="#contact" className="hover:text-blue-600">Contact</a>
        </nav>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          Get Started
        </button>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-8 py-16 bg-gradient-to-r from-blue-600 to-blue-400 text-white">
        <div className="md:w-1/2 space-y-5">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Smart Banking for a Digital World
          </h2>
          <p className="text-lg text-blue-100">
            Manage your money, save securely, and make fast payments — all in one platform.
          </p>
          <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50">
            Create Free Account
          </button>
        </div>
        <div className="md:w-1/2 mt-10 md:mt-0">
          <img
            src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80"
            alt="Fintech Illustration"
            className="rounded-lg shadow-lg"
          />
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-8 py-16 text-center">
        <h3 className="text-3xl font-bold mb-10">Why Choose Finitech?</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-3 text-blue-600">Secure Transactions</h4>
            <p>Every transaction is protected with top-notch encryption technology.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-3 text-blue-600">Instant Transfers</h4>
            <p>Send and receive funds anywhere, anytime — in seconds.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-3 text-blue-600">24/7 Support</h4>
            <p>Our support team is always ready to help, day or night.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-6">
        <p>&copy; {new Date().getFullYear()} Finitech. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;