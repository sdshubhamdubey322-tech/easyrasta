import React, { useState, useEffect } from "react";
import { Fuel, MapPin, IndianRupee } from "lucide-react";
import img1 from "../image/app-preview.png";
import img2 from "../image/app-preview.png";
import img3 from "../image/app-preview.png";
import Header from "../Header";

const FuelPrices = () => {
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
      <Header />

      {/* Hero Section */}
      <div className="bg-orange-500 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <Fuel size={48} className="mx-auto mb-4" />
          <h1 className="text-4xl font-bold mb-4">Find Fuel Prices</h1>
          <p className="text-lg max-w-2xl mx-auto">
            Check live petrol & diesel prices near you and plan your journey
            smartly.
          </p>
        </div>
      </div>

      {/* 🔥 APP PREVIEW IMAGES SECTION */}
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

      {/* Content Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <div className="w-14 h-14 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
              <IndianRupee className="text-orange-500" />
            </div>
            <h3 className="text-xl font-semibold mb-2">
              Live Petrol & Diesel Prices
            </h3>
            <p className="text-gray-600">
              Get updated fuel prices based on the latest government and oil
              company rates.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <div className="w-14 h-14 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
              <MapPin className="text-orange-500" />
            </div>
            <h3 className="text-xl font-semibold mb-2">
              Location-Based Search
            </h3>
            <p className="text-gray-600">
              Find fuel prices near your current location or any city you
              search.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <div className="w-14 h-14 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
              <Fuel className="text-orange-500" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Plan Fuel Costs</h3>
            <p className="text-gray-600">
              Helps travelers estimate fuel expenses and choose the best routes
              and stations.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition">
            Search Fuel Prices
          </button>
        </div>
      </div>
    </div>
  );
};

export default FuelPrices;
