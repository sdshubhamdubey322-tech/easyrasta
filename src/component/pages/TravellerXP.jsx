import React, { useState, useEffect } from "react";
import {
  Trophy,
  Star,
  MapPin,
  Calendar,
  BadgeCheck,
  TrendingUp,
} from "lucide-react";
import img1 from "../image/app-preview.png";
import img2 from "../image/app-preview.png";
import img3 from "../image/app-preview.png";
import Header from "../Header";

const TravellerXP = () => {
  const [current, setCurrent] = useState(0);
    useEffect(() => {
      const timer = setInterval(() => {
        setCurrent((prev) => (prev + 1) % images.length);
      }, 3000);
  
      return () => clearInterval(timer);
    }, []);
    const images = [img1, img2, img3];
  return (
    <div className="min-h-screen bg-gray-50">
      <Header/>
      {/* Hero Section */}
      <div className="bg-orange-500 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <Trophy size={48} className="mx-auto mb-4" />
          <h1 className="text-4xl font-bold mb-4">Traveller XP Scores</h1>
          <p className="text-lg max-w-2xl mx-auto">
            Earn XP for every journey and event. Level up your traveler profile
            and get recognized.
          </p>
        </div>
      </div>

      <div
        className="relative py-20 overflow-hidden bg-cover bg-center mt-3"
        style={{
          backgroundImage: `url(https://www.shutterstock.com/shutterstock/photos/2389691835/display_1500/stock-vector-urban-detailed-map-vector-illustration-of-city-map-with-beach-port-2389691835.jpg`,
        }}
      >
        <div className="container mx-auto px-4">
          <div className="relative max-w-5xl mx-auto">
            {/* Slides */}
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {images.map((img, index) => (
                <div
                  key={index}
                  className="min-w-full flex justify-center gap-10"
                >
                  <img
                    src={img}
                    className={`rounded-3xl shadow-2xl w-[260px] ${
                      index === 1 ? "md:w-[300px] md:-mt-10" : ""
                    }`}
                  />
                </div>
              ))}
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 w-6 rounded-full transition ${
                    current === i ? "bg-orange-500" : "bg-orange-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* XP Overview */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <StatCard title="Total XP" value="4,850 XP" icon={<Star />} />
          <StatCard title="Current Level" value="Level 7" icon={<TrendingUp />} />
          <StatCard title="Events Joined" value="18" icon={<Calendar />} />
        </div>
      </div>

      {/* How XP is Earned */}
      <div className="container mx-auto px-4 pb-16">
        <h2 className="text-2xl font-bold text-center mb-10">
          How You Earn XP
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <XPCard
            icon={<MapPin />}
            title="Travel Journeys"
            desc="Earn XP for every trip you complete."
            xp="+100 XP"
          />
          <XPCard
            icon={<Calendar />}
            title="Event Participation"
            desc="Join rides & meetups to gain XP."
            xp="+250 XP"
          />
          <XPCard
            icon={<BadgeCheck />}
            title="Achievements"
            desc="Complete milestones and challenges."
            xp="+500 XP"
          />
          <XPCard
            icon={<Star />}
            title="Consistency Bonus"
            desc="Regular travel earns bonus XP."
            xp="+150 XP"
          />
        </div>
      </div>

      {/* Profile Recognition */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">
            XP-Based Profile & Recognition
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto mb-8">
            Your XP level appears on your profile. High-level travelers get
            special badges and community recognition.
          </p>

          <div className="flex justify-center gap-6 flex-wrap">
            <Badge label="Explorer" />
            <Badge label="Road Master" />
            <Badge label="Elite Traveller" />
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-orange-50 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">
          Start Earning XP Today
        </h2>
        <p className="text-gray-600 mb-6">
          Travel more, join events, and climb the leaderboard.
        </p>

        <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition">
          View My Profile
        </button>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon }) => (
  <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
    <div className="w-12 h-12 mx-auto mb-4 bg-orange-100 rounded-lg flex items-center justify-center text-orange-500">
      {icon}
    </div>
    <h3 className="text-lg font-semibold">{title}</h3>
    <p className="text-2xl font-bold mt-2">{value}</p>
  </div>
);

const XPCard = ({ icon, title, desc, xp }) => (
  <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition text-center">
    <div className="w-12 h-12 mx-auto bg-orange-100 rounded-lg flex items-center justify-center mb-4 text-orange-500">
      {icon}
    </div>
    <h3 className="font-semibold text-lg mb-1">{title}</h3>
    <p className="text-gray-600 text-sm mb-3">{desc}</p>
    <span className="inline-block bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-semibold">
      {xp}
    </span>
  </div>
);

const Badge = ({ label }) => (
  <span className="bg-orange-500 text-white px-5 py-2 rounded-full font-semibold">
    {label}
  </span>
);

export default TravellerXP;
