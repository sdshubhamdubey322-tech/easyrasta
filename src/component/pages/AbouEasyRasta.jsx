import React from "react";
import { Flag, Target, HeartHandshake } from "lucide-react";

const AboutEasyRasta = () => {
  return (
    <div id="abouteasy" className="min-h-screen bg-gray-50">
      
      {/* Hero Section */}
      <div className="bg-orange-500 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">About Easy Rasta</h1>
          <p className="text-lg max-w-2xl mx-auto opacity-95">
            Making every journey smarter, safer, and more affordable for
            travelers.
          </p>
        </div>
      </div>

      {/* Brand Story */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto text-center">
          <Flag className="mx-auto text-orange-500 mb-4" size={36} />
          <h2 className="text-3xl font-bold mb-4">Our Brand Story</h2>
          <p className="text-gray-600 leading-relaxed">
            Easy Rasta was born from a simple idea — traveling should be easy,
            transparent, and stress-free. Whether it’s finding the best fuel
            prices, discovering travel events, or tracking vehicle expenses,
            travelers deserve a smarter companion on the road.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            
            {/* Vision */}
            <div className="text-center">
              <Target className="mx-auto text-orange-500 mb-4" size={36} />
              <h3 className="text-2xl font-bold mb-3">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To become India’s most trusted travel companion by simplifying
                road journeys through technology, community, and smart insights.
              </p>
            </div>

            {/* Mission */}
            <div className="text-center">
              <HeartHandshake
                className="mx-auto text-orange-500 mb-4"
                size={36}
              />
              <h3 className="text-2xl font-bold mb-3">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To empower travelers with real-time fuel prices, community
                events, expense tracking, and rewards — all in one easy-to-use
                platform.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Why Easy Rasta */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">
            Why Easy Rasta Was Created
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Travelers often face problems like unpredictable fuel prices, lack
            of reliable information, and no single place to manage travel
            expenses or connect with fellow travelers. Easy Rasta was created to
            solve these real-world challenges by combining technology,
            transparency, and community — making every journey smarter and more
            rewarding.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-orange-50 py-16">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">
            Join the Easy Rasta Journey
          </h3>
          <p className="text-gray-600 mb-6">
            Travel smarter. Save more. Explore together.
          </p>
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition">
            Explore Easy Rasta
          </button>
        </div>
      </section>

    </div>
  );
};

export default AboutEasyRasta;
