import React,{useState,useEffect} from "react";
import {
  Fuel,
  ShieldCheck,
  FileText,
  Wrench,
  Car,
  ParkingCircle,
  IndianRupee,
  Bell
} from "lucide-react";
import img1 from "../image/app-preview.png";
import img2 from "../image/app-preview.png";
import img3  from "../image/app-preview.png";
import Header from "../Header";

const VehicleExpenses = () => {
  const[current,setCurrent]=useState(0)
      useEffect(() => {
      const timer = setInterval(() => {
        setCurrent((prev) => (prev + 1) % images.length);
      }, 3000);
    
      return () => clearInterval(timer);
    }, []);
      const images=[img1,img2,img3]
  return (
    <div className="min-h-screen bg-gray-50">
      <Header/>
      {/* Hero Section */}
      <div className="bg-orange-500 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <IndianRupee size={48} className="mx-auto mb-4" />
          <h1 className="text-4xl font-bold mb-4">
            Vehicle Expense Tracking
          </h1>
          <p className="text-lg max-w-2xl mx-auto">
            Track every rupee spent on your vehicle and never miss important
            renewals.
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


      {/* Expense Categories */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
          Expense Categories
        </h2>

        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8">
          <ExpenseCard icon={<Fuel />} title="Fuel" />
          <ExpenseCard icon={<ShieldCheck />} title="Insurance" />
          <ExpenseCard icon={<FileText />} title="PUC" />
          <ExpenseCard icon={<Wrench />} title="Maintenance" />
          <ExpenseCard icon={<Car />} title="Repairs" />
          <ExpenseCard icon={<ParkingCircle />} title="Parking" />
          <ExpenseCard icon={<Car />} title="Tolls" />
        </div>
      </div>

      {/* Expense History */}
      <div className="container mx-auto px-4 pb-16">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Expense History
        </h2>

        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-4 text-left">Date</th>
                <th className="p-4 text-left">Category</th>
                <th className="p-4 text-left">Description</th>
                <th className="p-4 text-left">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="p-4">12 Jan 2026</td>
                <td className="p-4">Fuel</td>
                <td className="p-4">Petrol refill</td>
                <td className="p-4 font-semibold">₹2,000</td>
              </tr>
              <tr className="border-t">
                <td className="p-4">05 Jan 2026</td>
                <td className="p-4">Insurance</td>
                <td className="p-4">Annual renewal</td>
                <td className="p-4 font-semibold">₹8,500</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Reminders */}
      <div className="bg-orange-50 py-16">
        <div className="container mx-auto px-4 text-center">
          <Bell size={40} className="mx-auto text-orange-500 mb-4" />
          <h2 className="text-2xl font-bold mb-2">
            Smart Reminders
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Get notified before insurance expiry, PUC renewal, or scheduled
            maintenance.
          </p>

          <button className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition">
            Enable Reminders
          </button>
        </div>
      </div>
    </div>
  );
};

const ExpenseCard = ({ icon, title }) => (
  <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition text-center">
    <div className="w-14 h-14 mx-auto bg-orange-100 rounded-lg flex items-center justify-center mb-4 text-orange-500">
      {icon}
    </div>
    <h3 className="font-semibold text-lg">{title}</h3>
  </div>
);

export default VehicleExpenses;
