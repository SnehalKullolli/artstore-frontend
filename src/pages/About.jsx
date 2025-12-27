// ======================= pages/About.jsx =======================
export default function About() {
  return (
    <div className="min-h-screen bg-white px-6 md:px-20 py-16">

      {/* Heading */}
      <h2 className="text-4xl font-bold text-center font-['Playfair_Display'] text-gray-900">
        About Me
      </h2>

      {/* Separator */}
      <div className="w-24 h-1 bg-gray-300 mx-auto mt-4 mb-12 rounded-full"></div>

      {/* Content Wrapper */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Left — Text */}
        <div>
          <p className="text-lg leading-relaxed font-['Inter'] text-gray-700">
            Art, for me, is more than a passion — it is a language of emotions,
            colors, and stories. Every stroke I paint comes from a place of
            reflection and observation, capturing moments that speak quietly yet
            profoundly.  
            <br /><br />
            My work explores portraits, serene landscapes, and abstract
            expressions, each crafted with patience, depth, and intention.  
            Through my art, I hope to connect with people, evoke feelings, and
            bring beauty to the spaces they live in.
          </p>
        </div>

        {/* Right — Image */}
        <div className="flex justify-center">
          <img
            src="/artist.jpg"
            alt="Artist Portrait"
            className="w-72 h-72 object-cover rounded-2xl shadow-lg border"
          />
        </div>

      </div>
    </div>
  );
}


