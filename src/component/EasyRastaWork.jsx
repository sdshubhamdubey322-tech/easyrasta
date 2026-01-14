import React from 'react'
import { 
  DollarSign,
  Users,
  Car,
  TrendingUp,
 
} from 'lucide-react';

const EasyRastaWork = () => {
  return (
    <div>
         {/* How Easy Rasta Works Section */}
        <section id="easyrasta" className="py-16 bg-gradient-to-r from-orange-50 to-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
              How <span className="text-orange-500">Easy Rasta</span> Works
            </h2>
            <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
              Four simple steps to transform your travel experience
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-full bg-orange-500 mx-auto flex items-center justify-center text-white font-bold text-xl">1</div>
                  <div className="absolute top-10 left-1/2 w-full h-0.5 bg-orange-200 hidden lg:block"></div>
                </div>
                <Car className="mx-auto mb-4 text-orange-500" size={32} />
                <h3 className="text-xl font-semibold mb-2">Add Your Vehicle</h3>
                <p className="text-gray-600">Register your car or bike to get personalized insights.</p>
              </div>
              
              <div className="text-center">
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-full bg-orange-500 mx-auto flex items-center justify-center text-white font-bold text-xl">2</div>
                  <div className="absolute top-10 left-1/2 w-full h-0.5 bg-orange-200 hidden lg:block"></div>
                </div>
                <DollarSign className="mx-auto mb-4 text-orange-500" size={32} />
                <h3 className="text-xl font-semibold mb-2">Track Expenses & Fuel</h3>
                <p className="text-gray-600">Log fuel fill-ups and maintenance costs automatically.</p>
              </div>
              
              <div className="text-center">
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-full bg-orange-500 mx-auto flex items-center justify-center text-white font-bold text-xl">3</div>
                  <div className="absolute top-10 left-1/2 w-full h-0.5 bg-orange-200 hidden lg:block"></div>
                </div>
                <Users className="mx-auto mb-4 text-orange-500" size={32} />
                <h3 className="text-xl font-semibold mb-2">Join Events</h3>
                <p className="text-gray-600">Discover and participate in travel events and meetups.</p>
              </div>
              
              <div className="text-center">
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-full bg-orange-500 mx-auto flex items-center justify-center text-white font-bold text-xl">4</div>
                </div>
                <TrendingUp className="mx-auto mb-4 text-orange-500" size={32} />
                <h3 className="text-xl font-semibold mb-2">Earn XP While Traveling</h3>
                <p className="text-gray-600">Gain XP points on every trip and climb the leaderboards.</p>
              </div>
            </div>
          </div>
        </section>

    </div>
  )
}

export default EasyRastaWork