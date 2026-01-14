import React from "react";
import { Link} from "react-router-dom";
import { 
  Calendar, 
  DollarSign,
  Fuel,
  TrendingUp,
  
} from 'lucide-react';
const KeyHighLights = () => {
  return (
    <div>
      {/* Key Highlights Section */}
     
        <section id="features" className="scroll-mt-24 py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
              Key <span className="text-orange-500">Highlights</span>
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Link to="fuelprice">
              <div className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition">
                <div className="w-14 h-14 rounded-lg bg-orange-100 flex items-center justify-center mb-4">
                  <Fuel className="text-orange-500" size={28} />
                </div>
                <h2 className="text-xl font-semibold mb-2">Find Fuel Prices</h2>
                <p className="text-gray-600">Get real-time fuel prices at stations near you. Save money by finding the best rates.</p>
              </div>
              </Link>
              
              <Link to="/event">
              <div className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition">
                <div className="w-14 h-14 rounded-lg bg-orange-100 flex items-center justify-center mb-4">
                  <Calendar className="text-orange-500" size={28} />
                </div>
                <h3 className="text-xl font-semibold mb-2">Discover & Join Events</h3>
                <p className="text-gray-600">Find travel events, meetups, and road trips. Connect with fellow travelers.</p>
              </div>
              </Link>
              
              <Link to="/vehicleexpenses">
              <div className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition">
                <div className="w-14 h-14 rounded-lg bg-orange-100 flex items-center justify-center mb-4">
                  <DollarSign className="text-orange-500" size={28} />
                </div>
                <h3 className="text-xl font-semibold mb-2">Track Vehicle Expenses</h3>
                <p className="text-gray-600">Monitor fuel costs, maintenance, and all travel expenses in one place.</p>
              </div>
              </Link>
              
              <Link to="/traveller">
              <div className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition">
                <div className="w-14 h-14 rounded-lg bg-orange-100 flex items-center justify-center mb-4">
                  <TrendingUp className="text-orange-500" size={28} />
                </div>
                <h3 className="text-xl font-semibold mb-2">Traveller XP Scores</h3>
                <p className="text-gray-600">Earn XP points for every journey. Level up and unlock exclusive rewards.</p>
              </div>
              </Link>
            </div>
          </div>
        </section>
       

    </div>
  );
};

export default KeyHighLights;
