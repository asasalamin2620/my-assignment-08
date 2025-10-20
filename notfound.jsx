import React from "react";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-center">
      {/* Header */}
      <header className="flex justify-between items-center p-4 shadow-md bg-white">
        <div className="text-xl font-bold text-indigo-600">HIRNO.IO</div>
        <nav className="space-x-6 text-gray-700">
          <a href="/" className="hover:text-indigo-600">Home</a>
          <a href="/apps" className="hover:text-indigo-600">Apps</a>
          <a href="/installation" className="hover:text-indigo-600">Installation</a>
        </nav>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
          Contribute
        </button>
      </header>

      {/* Main Content */}
      <main className="flex flex-col items-center justify-center flex-grow p-8">
        <img
          src="https://cdn-icons-png.flaticon.com/512/7486/7486902.png"
          alt="404 Illustration"
          className="w-64 h-64 mb-6"
        />
        <h1 className="text-5xl font-extrabold text-indigo-600 mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-2">Oops, page not found!</h2>
        <p className="text-gray-600 mb-6">
          The page you are looking for is not available.
        </p>
        <a
          href="/"
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
        >
          Go Back
        </a>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-6">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <div>
            <h3 className="font-bold text-lg">HIRNO.IO</h3>
            <p className="text-gray-400 text-sm">Copyright © 2025 – All right reserved</p>
          </div>
          <div className="flex space-x-4 text-gray-400">
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-linkedin-in"></i></a>
            <a href="#"><i className="fab fa-github"></i></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
