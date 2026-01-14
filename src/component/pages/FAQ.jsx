import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    id: 1,
    question: "Is Easy Rasta free?",
    answer:
      "Yes, Easy Rasta is free to use for all core features including fuel price checks, event discovery, and vehicle expense tracking. Some premium features may be introduced in the future.",
  },
  {
    id: 2,
    question: "Which locations are supported?",
    answer:
      "Easy Rasta currently supports major cities and highways across India. We are continuously expanding coverage to more locations.",
  },
  {
    id: 3,
    question: "How accurate are fuel prices?",
    answer:
      "Fuel prices are updated regularly based on official oil company data and trusted sources. Actual prices may vary slightly by petrol pump.",
  },
  {
    id: 4,
    question: "Can I add multiple vehicles?",
    answer:
      "Yes, you can add and manage multiple vehicles within Easy Rasta, including cars and bikes, and track expenses separately for each.",
  },
  {
    id: 5,
    question: "How do XP scores work?",
    answer:
      "You earn XP by traveling, participating in events, and maintaining consistent activity. XP levels unlock badges, recognition, and future rewards.",
  },
];

const FAQ = () => {
  const [openId, setOpenId] = useState(null);

  const toggleFAQ = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div id="faq" className="min-h-screen bg-gray-50">
      
      {/* Hero */}
      <div className="bg-orange-500 text-white py-16 text-center">
        <h1 className="text-4xl font-bold mb-3">Frequently Asked Questions</h1>
        <p className="opacity-90">
          Everything you need to know about Easy Rasta
        </p>
      </div>

      {/* FAQ Section */}
      <div className="container mx-auto px-4 py-16 max-w-3xl">
        {faqs.map((faq) => (
          <div
            key={faq.id}
            className="bg-white rounded-xl shadow mb-4 overflow-hidden"
          >
            <button
              onClick={() => toggleFAQ(faq.id)}
              className="w-full flex items-center justify-between p-5 text-left"
            >
              <span className="font-semibold text-gray-800">
                {faq.question}
              </span>
              <ChevronDown
                className={`transition-transform ${
                  openId === faq.id ? "rotate-180" : ""
                }`}
              />
            </button>

            {openId === faq.id && (
              <div className="px-5 pb-5 text-gray-600">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="bg-orange-50 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">
          Still have questions?
        </h2>
        <p className="text-gray-600 mb-6">
          Reach out to us and we’ll be happy to help.
        </p>
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition">
          Contact Support
        </button>
      </div>

    </div>
  );
};

export default FAQ;
