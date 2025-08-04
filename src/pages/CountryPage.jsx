import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";


export default function CountryPage() {
  const { code } = useParams();
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCountry() {
      try {
        const res = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);
        const data = await res.json();
        setCountry(data[0]);
      } catch (err) {
        console.error("Failed to fetch country data", err);
      } finally {
        setLoading(false);
      }
    }

    fetchCountry();
  }, [code]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        <p className="text-xl animate-pulse">Loading country details...</p>
      </div>
    );
  }

  if (!country) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-lg text-red-500">Country data not found.</p>
      </div>
    );
  }

  const {
    name,
    flags,
    population,
    region,
    capital,
    languages,
    currencies,
    subregion,
    timezones,
  } = country;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-800 to-gray-900 text-white px-6 py-16">
        <Link to="/" className="inline-block mt-10 text-purple-400 hover:underline">
  ← Back to Home
</Link>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-6 mb-10">
          <img src={flags.svg} alt={name.common} className="w-32 h-24 object-cover border rounded shadow" />
          <div>
            <h1 className="text-4xl font-bold">{name.common}</h1>
            <p className="text-sm text-gray-300 italic">{name.official}</p>
          </div>
        </div>

        <div className="space-y-4 text-lg">
          <p><strong className="text-pink-400">Capital:</strong> {capital?.[0] || "N/A"}</p>
          <p><strong className="text-pink-400">Region:</strong> {region} ({subregion})</p>
          <p><strong className="text-pink-400">Population:</strong> {population.toLocaleString()}</p>
          <p><strong className="text-pink-400">Languages:</strong> {languages ? Object.values(languages).join(", ") : "N/A"}</p>
          <p><strong className="text-pink-400">Currency:</strong> {currencies ? Object.values(currencies).map(cur => `${cur.name} (${cur.symbol})`).join(", ") : "N/A"}</p>
          <p><strong className="text-pink-400">Timezones:</strong> {timezones.join(", ")}</p>
        </div>
      </div>
    </div>
  );
}
