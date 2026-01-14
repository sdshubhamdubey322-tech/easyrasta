import React from "react";

import {
  Smartphone,
  Calendar,
  DollarSign,
  Fuel,
  TrendingUp,
} from "lucide-react";
import KeyHighLights from "./KeyHighLights";
import WhoIsIt from "./WhoIsIt";
import Footer from "./Footer";
import EasyRastaWork from "./EasyRastaWork";
import Header from "./Header";
import AboutEasyRasta from "./pages/AbouEasyRasta";
import FAQ from "./pages/FAQ";



const HomePage = () => {
  

  return (
    <div  id="home" className="min-h-screen flex flex-col bg-gray-500">
      <Header/>
      

      {/* Main Content - Home Page Sections */}
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-white to-orange-300 py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                  Travel Smarter with{" "}
                  <span className="text-orange-500">Easy Rasta</span>
                </h1>
                <p className="text-lg text-gray-600 mb-8">
                  Your all-in-one companion for fuel prices, travel events,
                  expense tracking, and earning XP on every journey. Transform
                  how you travel across Pakistan.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-6 py-3 rounded-lg transition flex items-center justify-center space-x-2">
                    <Smartphone size={20} />
                    <span>Download Now</span>
                  </button>
                  <button className="bg-white hover:bg-gray-100 text-gray-800 font-medium px-6 py-3 rounded-lg border transition">
                    Explore Features
                  </button>
                </div>
              </div>
              <div className="relative">
                <div className="bg-gradient-to-r from-orange-400 to-orange-500 rounded-2xl p-1 shadow-xl">
                  <div className="bg-white rounded-xl p-4">
                    <div className="flex space-x-2 mb-4">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                    <div className="bg-gradient-to-b from-gray-50 to-white rounded-lg p-4 shadow-inner">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-orange-50 p-4 rounded-lg">
                          <Fuel className="text-orange-500 mb-2" size={24} />
                          <h3 className="font-semibold">Fuel Prices</h3>
                          <p className="text-sm text-gray-600">Live updates</p>
                        </div>
                        <div className="bg-orange-50 p-4 rounded-lg">
                          <Calendar
                            className="text-orange-500 mb-2"
                            size={24}
                          />
                          <h3 className="font-semibold">Events</h3>
                          <p className="text-sm text-gray-600">Join nearby</p>
                        </div>
                        <div className="bg-orange-50 p-4 rounded-lg">
                          <DollarSign
                            className="text-orange-500 mb-2"
                            size={24}
                          />
                          <h3 className="font-semibold">Expenses</h3>
                          <p className="text-sm text-gray-600">Track & save</p>
                        </div>
                        <div className="bg-orange-50 p-4 rounded-lg">
                          <TrendingUp
                            className="text-orange-500 mb-2"
                            size={24}
                          />
                          <h3 className="font-semibold">XP Score</h3>
                          <p className="text-sm text-gray-600">Earn rewards</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <KeyHighLights />

        <EasyRastaWork />

        <WhoIsIt />
        <AboutEasyRasta/>
        <FAQ/>
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;
