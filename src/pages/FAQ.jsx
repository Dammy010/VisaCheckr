const faqs = [
  {
    question: "Is VisaCheckr free to use?",
    answer: "Yes, it's completely free and accessible to all users.",
  },
  {
    question: "How accurate is the visa information?",
    answer: "We try to keep information updated, but always verify with official embassy sources.",
  },
  {
    question: "Do I need to create an account?",
    answer: "No, VisaCheckr doesn't require any registration to use the basic features.",
  },
  {
    question: "Can VisaCheckr tell me if I need a visa for multiple countries?",
    answer: "Yes, you can search multiple destinations to check visa requirements for each one.",
  },
  {
    question: "Does VisaCheckr support all nationalities?",
    answer: "We support most nationalities, but coverage may vary. We're continuously expanding our database.",
  },
  {
    question: "How often is the visa data updated?",
    answer: "We update our visa rules database regularly, but always recommend double-checking with the embassy.",
  },
  {
    question: "Is VisaCheckr affiliated with any government agencies?",
    answer: "No, VisaCheckr is an independent platform and not affiliated with any government body.",
  },
  {
    question: "Can I use VisaCheckr on mobile devices?",
    answer: "Yes, VisaCheckr is fully responsive and works seamlessly on phones and tablets.",
  },
  {
    question: "Can I save or share my visa results?",
    answer: "Currently, you can copy or screenshot your results. Save/share features are coming soon.",
  },
  {
    question: "What if I find incorrect information?",
    answer: "Please report any discrepancies via our feedback form — we appreciate your help improving the tool.",
  },
];

export default function FAQ() {
  return (
    <div className="bg-gradient-to-br from-slate-900 via-gray-800 to-gray-900 text-white px-4 py-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-extrabold mb-12 text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 animate-slide-up">
          Frequently Asked Questions
        </h2>
        <div className="space-y-6">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-gray-800 bg-opacity-70 p-6 rounded-xl shadow-xl border border-gray-700 transform transition-all duration-300 hover:scale-105 animate-fade-in"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <h3 className="text-xl font-semibold text-pink-400">{faq.question}</h3>
              <p className="text-gray-300 mt-2">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
