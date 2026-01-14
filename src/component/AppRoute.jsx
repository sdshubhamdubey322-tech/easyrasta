import { BrowserRouter, Routes, Route } from "react-router-dom";

import React from 'react'
import ContactUs from "./ContactUs";
import HomePage from "./HomePage";
import FindFuelPrices from "./pages/FindFuelPrices";
import Events from "./pages/Events";
import VehicleExpenses from "./pages/VehicleExpenses";
import TravellerXP from "./pages/TravellerXP";

const AppRoute = () => {
  return (
    
   <Routes>
    <Route path="/" element={<HomePage/>}/>
    <Route path="/contact" element={<ContactUs/>}/>
    <Route path="/fuelprice" element={<FindFuelPrices/>}/>
    <Route path="/event" element={<Events/>}/>
    <Route path="/vehicleexpenses" element={<VehicleExpenses/>}/>
    <Route path="/traveller" element={<TravellerXP/>}/>
   </Routes>

    
  )
}

export default AppRoute