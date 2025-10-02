"use client";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center bg-gradient-to-b from-purple-50 to-pink-50">
      {/* 🌟 Header */}
      <header className="bg-gradient-to-r from-purple-700 to-pink-600 text-white w-full p-5 flex justify-between items-center shadow-md">
        <h1 className="text-2xl font-bold">Samra Manak</h1>
        <nav className="space-x-6 font-medium">
          <a href="#home" className="hover:text-yellow-300">Home</a>
          <a href="#about" className="hover:text-yellow-300">About</a>
          <a href="#projects" className="hover:text-yellow-300">Projects</a>
          <a href="#contact" className="hover:text-yellow-300">Contact</a>
        </nav>
      </header>

      {/* 🌟 Hero Section */}
      <section
        id="home"
        className="w-full max-w-5xl mt-12 px-4 flex flex-col md:flex-row items-center gap-8"
      >
        <div className="flex-1">
          <h2 className="text-4xl font-bold mb-4 text-purple-800">
            Hi, I’m Samra 👋
          </h2>
          <p className="text-gray-700 mb-6">
            I am a passionate web developer who loves creating clean and
            modern websites using Next.js and Tailwind CSS.
          </p>
          <button className="px-5 py-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-lg shadow hover:opacity-90">
            Contact Me
          </button>
        </div>
        <div className="flex-1">
          <Image
            src="/p.jpg"
            alt="Profile Picture"
            width={400}
            height={400}
            className="rounded-2xl shadow-lg border-4 border-purple-200"
          />
        </div>
      </section>

      {/* 🌟 About Section */}
      <section
        id="about"
        className="w-full max-w-4xl mt-16 px-4 text-center"
      >
        <h2 className="text-3xl font-bold mb-4 text-purple-700">About Me</h2>
        <p className="text-gray-700 mb-6">
          I am a student and developer who enjoys learning new
          technologies and building cool projects. My goal is to
          provide quality work and a great user experience.
        </p>
        <Image
          src="/a.jpg"
          alt="About Image"
          width={600}
          height={300}
          className="rounded-2xl shadow-md mx-auto border-4 border-pink-200"
        />
      </section>

      {/* 🌟 Projects Section */}
      <section
        id="projects"
        className="w-full max-w-5xl mt-16 px-4 bg-gradient-to-r from-purple-100 to-pink-100 py-10 rounded-2xl shadow-inner"
      >
        <h2 className="text-3xl font-bold text-center mb-8 text-purple-800">
          Projects
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-4 rounded-lg shadow hover:shadow-xl transition">
            <Image
              src="/p1.jpg"
              alt="Project 1"
              width={400}
              height={250}
              className="rounded-md"
            />
            <h3 className="text-xl font-semibold mt-3 text-purple-700">Project 1</h3>
            <p className="text-gray-600">
              Short description of project 1.
            </p>
          </div>

          <div className="bg-white p-4 rounded-lg shadow hover:shadow-xl transition">
            <Image
              src="/p2.jpg"
              alt="Project 2"
              width={400}
              height={250}
              className="rounded-md"
            />
            <h3 className="text-xl font-semibold mt-3 text-purple-700">Project 2</h3>
            <p className="text-gray-600">
              Short description of project 2.
            </p>
          </div>

          <div className="bg-white p-4 rounded-lg shadow hover:shadow-xl transition">
            <Image
              src="/p3.jpg"
              alt="Project 3"
              width={400}
              height={250}
              className="rounded-md"
            />
            <h3 className="text-xl font-semibold mt-3 text-purple-700">Project 3</h3>
            <p className="text-gray-600">
              Short description of project 3.
            </p>
          </div>
        </div>
      </section>

      {/* 🌟 Contact Section */}
      <section
        id="contact"
        className="w-full max-w-4xl mt-16 px-4 text-center"
      >
        <h2 className="text-3xl font-bold mb-4 text-pink-700">Contact</h2>
        <p className="text-gray-700 mb-4">
          Get in touch with me at:
        </p>
        <a
          href="mailto:youremail@example.com"
          className="text-purple-700 font-semibold hover:text-pink-600"
        >
          youremail@example.com
        </a>
      </section>

      {/* 🌟 Footer */}
      <footer className="bg-gradient-to-r from-purple-700 to-pink-600 text-white text-center w-full p-5 mt-16">
        <p>
          © {new Date().getFullYear()} Samra Manak. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
