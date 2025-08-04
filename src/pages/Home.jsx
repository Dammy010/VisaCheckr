import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  const popularCountries = [
    { name: "Canada", code: "ca" },
    { name: "United States", code: "us" },
    { name: "Germany", code: "de" },
    { name: "France", code: "fr" },
    { name: "India", code: "in" },
    { name: "Nigeria", code: "ng" },
    { name: "Japan", code: "jp" },
    { name: "United Kingdom", code: "gb" },
    { name: "Australia", code: "au" },
    { name: "Brazil", code: "br" },
    { name: "South Africa", code: "za" },
  ];

  return (
    <div className="text-center font-sans">
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="py-20 px-6 bg-gradient-to-br from-purple-100 via-pink-50 to-purple-50"
      >
        <h1 className="text-4xl font-bold mb-4 text-purple-800 drop-shadow">
          Visa Requirements Checker
        </h1>
        <p className="text-lg mb-6 max-w-2xl mx-auto text-gray-700">
          Find out whether you need a visa to travel between two countries. Save
          time, plan smart.
        </p>
        <Link
          to="/check"
          className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-full text-lg transition duration-300 shadow"
        >
          Check Visa Requirements
        </Link>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="py-16 px-6 bg-white"
      >
        <h2 className="text-3xl font-bold text-purple-700 mb-10">
          Why Use Our Checker?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto text-left">
          {[
            { title: "Fast & Reliable", desc: "Get up-to-date visa requirements within seconds." },
            { title: "Simple to Use", desc: "Just select your origin and destination countries to check requirements." },
            { title: "Accurate Guidance", desc: "We provide clear instructions and tips for visa applications." },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="p-6 bg-purple-100 rounded-xl shadow"
            >
              <h3 className="font-semibold text-xl mb-2">{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="py-16 px-6 bg-purple-50"
      >
        <h2 className="text-3xl font-bold text-purple-700 mb-10">
          How It Works
        </h2>
        <ol className="list-decimal list-inside max-w-3xl mx-auto text-left text-lg space-y-4 text-gray-700">
          <li>Select your departure and destination countries.</li>
          <li>Get instant visa requirement information and guidance.</li>
          <li>Follow the provided instructions to apply if necessary.</li>
        </ol>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="py-16 px-6 bg-gradient-to-r from-purple-100 to-pink-50"
      >
        <h2 className="text-3xl font-bold text-purple-700 mb-10">
          Popular Travel Destinations
        </h2>
        <div className="overflow-hidden">
          <motion.div
            className="flex gap-10 animate-scroll-horizontal w-max"
            style={{ animation: "scroll-horizontal 40s linear infinite" }}
          >
            {popularCountries.concat(popularCountries).map((country, idx) => (
              <motion.div
                key={`${country.code}-${idx}`}
                whileHover={{ scale: 1.1, rotate: 2 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <Link
                  to={`/country/${country.code}`}
                  className="flex-shrink-0 flex flex-col items-center space-y-2 w-32"
                >
                  <img
                    src={`https://flagcdn.com/w160/${country.code}.png`}
                    alt={country.name}
                    className="w-28 h-20 object-cover rounded shadow border"
                  />
                  <span className="text-base font-medium text-gray-800">
                    {country.name}
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <style>
        {`
          @keyframes scroll-horizontal {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }

          .animate-scroll-horizontal {
            animation: scroll-horizontal 40s linear infinite;
          }
        `}
      </style>
    </div>
  );
}
