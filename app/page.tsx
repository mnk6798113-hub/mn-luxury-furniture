import Image from "next/image";
export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f5ef] text-gray-900">
<nav className="bg-black text-white px-8 py-4 flex justify-between items-center sticky top-0 z-50">
  <h1 className="text-2xl font-bold text-yellow-400">
    Interiors King
  </h1>

  <div className="flex gap-6 font-semibold">
    <a href="#home" className="hover:text-yellow-400">Home</a>
    <a href="#about" className="hover:text-yellow-400">About</a>
    <a href="#gallery" className="hover:text-yellow-400">Gallery</a>
    <a href="#contact" className="hover:text-yellow-400">Contact</a>
  </div>

  <a
    href="tel:03226798113"
    className="bg-yellow-500 text-black px-4 py-2 rounded-lg font-bold"
  >
    Call Now
  </a>
</nav>
      {/* Hero Section */}
     <section
  id="home"
  className="bg-gradient-to-r from-black via-gray-900 to-black text-white py-24 text-center"
>
        <h1 className="text-6xl font-extrabold text-yellow-400">
          Interiors King
        </h1>

        <p className="text-3xl mt-4 font-semibold">
          Premium Luxury Furniture
        </p>

        <p className="mt-8 text-xl">
        <span className="font-bold text-yellow-300">Owner: Muhammad Nawaz Khan </span>
        </p>

        <div className="mt-10">
          <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-4 rounded-xl text-lg font-bold">
            Explore Collection
          </button>
        </div>
        <div className="mt-8 flex justify-center gap-4 flex-wrap">
  <a
    href="https://wa.me/923226798113"
    className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg font-bold"
  >
    WhatsApp Us
  </a>

  <a
    href="tel:03226798113"
    className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-3 rounded-lg font-bold"
  >
    Call Now
  </a>
</div>
      </section>

      {/* About */}
      <section
  id="about"
  className="py-20 px-8 max-w-6xl mx-auto"
>
        <h2 className="text-4xl font-bold mb-8">
          Welcome to Interiors King
        </h2>

        <div className="my-8 flex justify-center">
  <Image
   src="/furniture1.jpg"
    alt="Luxury Sofa"
    width={700}
    height={450}
    className="rounded-xl shadow-2xl"
  />
</div>

        <p className="text-lg leading-9">
          Interiors King is one of Pakistan's premium luxury furniture brands.
          We specialize in Royal Sofa Sets, Luxury Bedroom Sets, Dining Sets,
          Wardrobes, and Custom Furniture made with premium Sheesham wood,
          velvet fabric, and elegant craftsmanship.
        </p>
      </section>

      {/* Products */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-4xl font-bold text-center mb-12">
            Our Luxury Collection
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="shadow-xl rounded-xl p-8">
              <h3 className="text-2xl font-bold">
                Luxury Sofa Sets
              </h3>

              <p className="mt-4">
                Premium Royal Sofa Collections
              </p>

              <p className="mt-2 font-bold text-yellow-600">
                PKR 250,000+
              </p>
            </div>

            <div className="shadow-xl rounded-xl p-8">
              <h3 className="text-2xl font-bold">
                Luxury Beds
              </h3>

              <p className="mt-4">
                Turkish & Royal Bedroom Furniture
              </p>

              <p className="mt-2 font-bold text-yellow-600">
                PKR 350,000+
              </p>
            </div>

            <div className="shadow-xl rounded-xl p-8">
              <h3 className="text-2xl font-bold">
                Dining Sets
              </h3>

              <p className="mt-4">
                Premium Dining Collections
              </p>

              <p className="mt-2 font-bold text-yellow-600">
                PKR 270,000+
              </p>
            </div>

          </div>

        </div>
      </section>
{/* Furniture Gallery */}
<section
  id="gallery"
  className="py-20 bg-gray-100"
>
  <div className="max-w-6xl mx-auto px-6">
    <h2 className="text-4xl font-bold text-center mb-12">
      Our Furniture Gallery
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

      <img
        src="/furniture1.jpg"
        alt="Furniture 1"
        className="rounded-xl shadow-xl w-full h-72 object-cover"
      />

      <img
        src="/furniture2.jpg"
        alt="Furniture 2"
        className="rounded-xl shadow-xl w-full h-72 object-cover"
      />

      <img
        src="/furniture3.jpg"
        alt="Furniture 3"
        className="rounded-xl shadow-xl w-full h-72 object-cover"
      />

      <img
        src="/furniture4.jpg"
        alt="Furniture 4"
        className="rounded-xl shadow-xl w-full h-72 object-cover"
      />

      <img
        src="/furniture5.jpg"
        alt="Furniture 5"
        className="rounded-xl shadow-xl w-full h-72 object-cover"
      />

      <img
        src="/furniture6.jpg"
        alt="Furniture 6"
        className="rounded-xl shadow-xl w-full h-72 object-cover"
      />

    </div>
  </div>
</section>
{/* Customer Reviews */}
<section className="py-20 bg-white">
  <div className="max-w-6xl mx-auto px-6">
    <h2 className="text-4xl font-bold text-center mb-12">
      What Our Customers Say
    </h2>

    <div className="grid md:grid-cols-3 gap-8">

      <div className="bg-gray-100 p-6 rounded-xl shadow-lg">
        <p className="text-yellow-500 text-xl">⭐⭐⭐⭐⭐</p>
        <p className="mt-4">
          Amazing quality furniture. Highly recommended!
        </p>
        <h3 className="mt-4 font-bold">— Ali Khan</h3>
      </div>

      <div className="bg-gray-100 p-6 rounded-xl shadow-lg">
        <p className="text-yellow-500 text-xl">⭐⭐⭐⭐⭐</p>
        <p className="mt-4">
          Best luxury furniture showroom in Pakistan.
        </p>
        <h3 className="mt-4 font-bold">— Ahmed Raza</h3>
      </div>

      <div className="bg-gray-100 p-6 rounded-xl shadow-lg">
        <p className="text-yellow-500 text-xl">⭐⭐⭐⭐⭐</p>
        <p className="mt-4">
          Beautiful designs and excellent customer service.
        </p>
        <h3 className="mt-4 font-bold">— Usman Malik</h3>
      </div>

    </div>
  </div>
</section>
{/* Contact Form */}
<section className="py-20 bg-gray-100">
  <div className="max-w-3xl mx-auto px-6">
    <h2 className="text-4xl font-bold text-center mb-10">
      Contact Us
    </h2>

    <form className="space-y-6">

      <input
        type="text"
        placeholder="Your Name"
        className="w-full p-4 rounded-lg border"
      />

      <input
        type="tel"
        placeholder="Phone Number"
        className="w-full p-4 rounded-lg border"
      />

      <textarea
        placeholder="Your Message"
        rows={5}
        className="w-full p-4 rounded-lg border"
      ></textarea>

      <button
        type="submit"
        className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-4 rounded-lg font-bold w-full"
      >
        Send Message
      </button>

    </form>
  </div>
</section>
      {/* Footer */}
      <footer
  id="contact"
  className="bg-black text-white py-10 text-center"
>
        <h3 className="text-2xl font-bold">
          Interiors King
        </h3>

        <p className="mt-3">
        Owner: Muhammad Nawaz Khan
        </p>

        <p className="mt-2">
          Email: interiorsking1@gmail.com
        </p>

      </footer>

    </main>
  );
}