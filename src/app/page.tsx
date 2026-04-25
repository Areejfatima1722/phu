export default function Home() {
  return (
    <main className="p-10">
      <h1 className="text-4xl font-bold">My Business 🚀</h1>

      {/* About */}
      <section className="mt-10">
        <h2 className="text-2xl">About Us</h2>
        <p className="text-gray-600">
          We provide modern web solutions.
        </p>
        <img src="/image1.jpg" className="mt-4 w-72 rounded" />
      </section>

      {/* Contact */}
      <section className="mt-10">
        <h2 className="text-2xl">Contact</h2>
        <p>Phone: 123-456</p>
        <img src="/image2.jpg" className="mt-4 w-72 rounded" />
      </section>
    </main>
  );
}