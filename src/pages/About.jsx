export default function About() {
  return (
    <section className="bg-gradient-to-br from-slate-900 via-gray-800 to-gray-900 text-white px-6 py-20 animate-fade-in">
      <div className="max-w-5xl mx-auto text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 animate-slide-up">
          About VisaCheckr
        </h2>
        <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
          Making international travel smoother, smarter, and stress-free.
        </p>
      </div>

      <div className="space-y-6 text-lg text-gray-300 leading-relaxed max-w-4xl mx-auto">
        <p className="animate-fade-in delay-100 transition-all duration-700">
          🌍 <strong className="text-pink-400">Travel planning is frustrating</strong> — between changing visa policies, scattered embassy websites, and unreliable blogs, travelers often waste hours just figuring out visa rules.
        </p>
        <p className="animate-fade-in delay-200 transition-all duration-700">
          ✈️ <strong className="text-purple-400">VisaCheckr solves this</strong> by giving you a one-click tool to instantly know whether you need a visa to travel from Country A to Country B.
        </p>
        <p className="animate-fade-in delay-300 transition-all duration-700">
          🧭 Whether you're a digital nomad planning your next destination, a tourist organizing a multi-country trip, or a business traveler preparing a tight itinerary — VisaCheckr helps you save time and avoid surprises at the border.
        </p>
        <p className="animate-fade-in delay-400 transition-all duration-700">
          🔍 Powered by real-time data and presented in a sleek, user-friendly interface, we bring clarity and confidence to your travel decisions.
        </p>
      </div>
    </section>
  );
}
