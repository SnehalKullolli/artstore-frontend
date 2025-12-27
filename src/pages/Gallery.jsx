// ======================= pages/Gallery.jsx =======================
import { Link } from "react-router-dom";

export default function Gallery() {
  return (
    <div className="min-h-screen bg-white px-6 md:px-20 py-16">

      {/* Heading */}
      <h2 className="text-4xl font-bold text-center font-['Playfair_Display'] text-gray-900">
        Gallery
      </h2>

      {/* Separator */}
      <div className="w-24 h-1 bg-gray-300 mx-auto mt-4 mb-10 rounded-full"></div>

      {/* Intro Paragraph */}
      <p className="max-w-3xl mx-auto text-center text-lg text-black font-['Inter'] leading-relaxed">
        Explore my curated collection of artworks — capturing emotions,
        moments, and imagination through strokes, textures, and colors.
        Each category features a unique essence of my artistic journey.
      </p>

      {/* Separator */}
      <div className="w-full h-px bg-gray-200 mt-10 mb-16"></div>

      {/* Gallery Sections */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* Category 1 */}
        <Link
          to="/gallery/canvaspaintings"
          className="group block cursor-pointer"
        >
          <div className="overflow-hidden shadow-lg">
            <img
              src="/preview.jpeg"
              alt="Canvas Paintings"
              className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
          <h3 className="text-xl font-bold text-center mt-4 font-['Playfair_Display'] text-gray-900">
            Canvas Paintings
          </h3>
        </Link>

        {/* Category 2 */}
        <Link
          to="/gallery/sketches"
          className="group block cursor-pointer"
        >
          <div className="overflow-hidden shadow-lg">
            <img
              src="/preview.jpeg"
              alt="Sketches"
              className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
          <h3 className="text-xl font-bold text-center mt-4 font-['Playfair_Display'] text-gray-900">
            Sketches
          </h3>
        </Link>

        {/* Category 3 */}
        <Link
          to="/gallery/watercolorpaintings"
          className="group block cursor-pointer"
        >
          <div className="overflow-hidden shadow-lg">
            <img
              src="/preview.jpeg"
              alt="Watercolor Paintings"
              className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
          <h3 className="text-xl font-bold text-center mt-4 font-['Playfair_Display'] text-gray-900">
            Watercolor Paintings
          </h3>
        </Link>

      </div>
    </div>
  );
}



