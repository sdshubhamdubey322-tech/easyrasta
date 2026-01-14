import React from 'react'
import { 
  MapPin, 
  Users,
  Car,
  Globe,
  
} from 'lucide-react';

const WhoIsIt = () => {
  return (
    <div>
          {/* Who Is It For Section */}
        <section id="whois" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
              Who Is It <span className="text-orange-500">For</span>?
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-gradient-to-b from-white to-orange-50 border border-orange-100 rounded-xl p-6 hover:shadow-lg transition">
                <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mb-4">
                  <Car className="text-orange-500" size={28} />
                </div>
                <h3 className="text-xl font-semibold mb-2">Daily Commuters</h3>
                <p className="text-gray-600">Save on fuel costs and track daily travel expenses efficiently.</p>
              </div>
              
              <div className="bg-gradient-to-b from-white to-orange-50 border border-orange-100 rounded-xl p-6 hover:shadow-lg transition">
                <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mb-4">
                  <MapPin className="text-orange-500" size={28} />
                </div>
                <h3 className="text-xl font-semibold mb-2">Road Trip Travelers</h3>
                <p className="text-gray-600">Plan better trips with fuel stations, events, and expense tracking.</p>
              </div>
              
              <div className="bg-gradient-to-b from-white to-orange-50 border border-orange-100 rounded-xl p-6 hover:shadow-lg transition">
                <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mb-4">
                  <Users className="text-orange-500" size={28} />
                </div>
                <h3 className="text-xl font-semibold mb-2">Bike & Car Enthusiasts</h3>
                <p className="text-gray-600">Connect with like-minded people and join exclusive automotive events.</p>
              </div>
              
              <div className="bg-gradient-to-b from-white to-orange-50 border border-orange-100 rounded-xl p-6 hover:shadow-lg transition">
                <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mb-4">
                  <Globe className="text-orange-500" size={28} />
                </div>
                <h3 className="text-xl font-semibold mb-2">Travel Communities</h3>
                <p className="text-gray-600">Organize group travels and track collective expenses seamlessly.</p>
              </div>
            </div>
          </div>
        </section>
    </div>
  )
}

export default WhoIsIt