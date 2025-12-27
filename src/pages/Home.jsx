// ======================= pages/Home.jsx =======================

import homeBg from "../assets/bgimage.jpg";
import Header from "../components/Header";
export default function Home() {
  return (
    <div className="w-full">
     
      {/*Full Background Image Section */}
      <div
       
        className="h-screen bg-cover bg-center flex flex-col items-center justify-center text-white px-6"
        style={{ backgroundImage: `url(${homeBg})` }} // <-- your image path
      >
        
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16  font-['Playfair_Display'] tracking-wide">
          Welcome to Whispering Art
        </h2>

        <p className="max-w-2xl text-xl text-center drop-shadow-md font-['Cormorant_Garamond'] leading-relaxed">
  Welcome to my world of art — a space where imagination flows freely
  and emotions take shape on canvas. Each piece you see here is a story,
  a feeling, a whisper to the soul.
</p>

      </div>

      {/* White Background Sections */}

<div className="bg-white py-20 px-8">

  {/* Main Title */}
  <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900 font-['Playfair_Display'] tracking-wide">
    Explore My Art World
  </h2>

  {/* GRID */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-14">

    {/* Featured Artwork */}
    <div className="p-8 bg-gray-50 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300">
      <h3 className="text-2xl font-semibold mb-4 text-gray-900 font-['Playfair_Display']">
        🎨 Featured Artwork
      </h3>
      <p className="text-gray-700 leading-relaxed text-lg font-['Inter']">
        A curated selection of my latest and most loved paintings.
        Each creation holds a meaning, waiting for you to discover.
      </p>
    </div>

    {/* Custom Painting Orders */}
    <div className="p-8 bg-gray-50 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300">
      <h3 className="text-2xl font-semibold mb-4 text-gray-900 font-['Playfair_Display']">
        🖌️ Custom Painting Orders
      </h3>
      <p className="text-gray-700 leading-relaxed text-lg font-['Inter']">
        Have a vision in your mind? I create personalized artworks — portraits,
        scenery, abstract themes — perfect for gifting, home décor, or your own
        art collection.
      </p>
    </div>

    {/*  Why My Art */}
    <div className="p-8 bg-gray-50 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300">
      <h3 className="text-2xl font-semibold mb-4 text-gray-900 font-['Playfair_Display']">
        ❤️ Why My Art?
      </h3>
      <ul className="list-disc pl-6 text-gray-700 leading-relaxed text-lg font-['Inter'] space-y-2">
        <li>Unique hand-crafted paintings</li>
        <li>Premium quality materials</li>
        <li>Soulful and meaningful detailing</li>
        <li>Fully customizable and made with love</li>
      </ul>
    </div>

    {/*  Buy Paintings */}
    <div className="p-8 bg-gray-50 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300">
      <h3 className="text-2xl font-semibold mb-4 text-gray-900 font-['Playfair_Display']">
        🛒 Buy Original Paintings
      </h3>
      <p className="text-gray-700 leading-relaxed text-lg font-['Inter']">
        Browse through the gallery and bring home art that speaks to your heart.
        Worldwide shipping options available.
      </p>
    </div>

    {/*  Stay Connected — FULL WIDTH */}
    <div className="md:col-span-2 p-8 bg-gray-50 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300">
      <h3 className="text-2xl font-semibold mb-4 text-gray-900 font-['Playfair_Display']">
        📬 Stay Connected
      </h3>
      <p className="text-gray-700 leading-relaxed text-lg font-['Inter']">
        Want a personalized artwork or have a question? I’m always happy to
        connect! Visit the Contact page and feel free to reach out anytime.
      </p>
    </div>

  </div>
</div>

    </div>
  );
}



