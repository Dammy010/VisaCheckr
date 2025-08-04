import { useEffect, useState } from "react";

function getVisaInfo(from, to) {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (from === to) {
        resolve({
          from,
          to,
          visaRequired: false,
          notes: "No visa required for travel within the same country.",
        });
      } else if (from === "Nigeria" && to === "Canada") {
        resolve({
          from,
          to,
          visaRequired: true,
          visaType: "Visitor Visa (TRV)",
          duration: "Up to 6 months",
          notes: "Apply before arrival through the Canadian immigration portal.",
          applicationProcess: "Online application via IRCC portal.",
          processingTime: "Average 30 working days.",
          fees: "$100 CAD (approx.)",
          documentsRequired: [
            "Valid passport",
            "Travel itinerary",
            "Proof of funds",
            "Photographs",
            "Letter of invitation (if applicable)"
          ]
        });
      } else if (from === "Germany" && to === "France") {
        resolve({
          from,
          to,
          visaRequired: false,
          notes: "No visa required due to the Schengen Agreement.",
        });
      } else if (from === "India" && to === "United States") {
        resolve({
          from,
          to,
          visaRequired: true,
          visaType: "B1/B2 Visa",
          duration: "Up to 10 years (multiple entries)",
          notes: "Apply and get approval before travel.",
          applicationProcess: "Apply via U.S. embassy or consulate. Schedule biometrics & interview.",
          processingTime: "15–30 working days (varies)",
          fees: "$185 USD (non-refundable)",
          documentsRequired: [
            "Valid passport",
            "DS-160 confirmation",
            "Visa appointment confirmation",
            "Photo (as per spec)",
            "Proof of ties to home country"
          ]
        });
      } else {
        resolve({
          from,
          to,
          visaRequired: true,
          visaType: "Tourist Visa",
          duration: "Varies by country",
          notes: "Visa policies vary. Please consult the destination country’s embassy or immigration website.",
          applicationProcess: "Check official immigration site or local consulate.",
          processingTime: "Varies (7–30+ days)",
          fees: "Depends on destination",
          documentsRequired: [
            "Valid passport",
            "Completed application form",
            "Photographs",
            "Proof of accommodation",
            "Travel insurance"
          ]
        });
      }
    }, 1000);
  });
}

export default function VisaWidget({ from, to }) {
  const [loading, setLoading] = useState(true);
  const [visaInfo, setVisaInfo] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    getVisaInfo(from, to)
      .then((data) => setVisaInfo(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [from, to]);

  return (
    <section className="my-10 px-4 animate-fade-in-up">
      <h2 className="text-2xl font-bold text-center mb-6 text-white">
        Visa Information:{" "}
        <span className="text-blue-300">{from}</span>{" "}
        <span className="text-white">→</span>{" "}
        <span className="text-green-300">{to}</span>
      </h2>

      {loading ? (
        <div className="flex justify-center items-center h-40">
          <svg
            className="animate-spin h-10 w-10 text-blue-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8z"
            />
          </svg>
        </div>
      ) : error ? (
        <div className="text-center text-red-400">{error}</div>
      ) : visaInfo ? (
        <div className="bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-xl shadow-xl p-6 max-w-2xl mx-auto text-gray-800 space-y-5 transition-all duration-500 hover:shadow-2xl">
          <p>
            <strong>Visa Required:</strong>{" "}
            <span className={visaInfo.visaRequired ? "text-red-600 font-semibold" : "text-green-600 font-semibold"}>
              {visaInfo.visaRequired ? "Yes" : "No"}
            </span>
          </p>

          {visaInfo.visaRequired && (
            <>
              <div className="pt-2">
                <p><strong>Visa Type:</strong> {visaInfo.visaType}</p>
                <p><strong>Duration:</strong> {visaInfo.duration}</p>
                <p><strong>Fees:</strong> {visaInfo.fees}</p>
              </div>

              <div className="pt-2">
                <p><strong>Application Process:</strong> {visaInfo.applicationProcess}</p>
                <p><strong>Processing Time:</strong> {visaInfo.processingTime}</p>
              </div>

              <div className="pt-2">
                <p className="font-semibold">Documents Required:</p>
                <ul className="list-disc list-inside text-sm text-gray-700">
                  {visaInfo.documentsRequired.map((doc, index) => (
                    <li key={index}>{doc}</li>
                  ))}
                </ul>
              </div>
            </>
          )}

          <div className="pt-2">
            <p><strong>Notes:</strong> {visaInfo.notes}</p>
          </div>
        </div>
      ) : (
        <div className="text-center text-gray-200">No visa information available.</div>
      )}
    </section>
  );
}
