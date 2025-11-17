"use client"

import React, { useState } from'react';
import { Bell, Plus, Leaf,
  LayoutDashboard,
  Fuel,
  Settings,
  LogOut
 } from 'lucide-react';
import { LineChart, Line, XAxis, ResponsiveContainer } from 'recharts';
import { setNewEntry } from './states/entrySlice';
import {useSelector, useDispatch} from "react-redux"
import NewEntry from '../components/NewEntry';
import { useEffect } from 'react';
import { useLogout } from '../../utils/supabase/signOut';



export default function Page() {
  const {logout} = useLogout()
  
  const dispatch = useDispatch()
  const entry = useSelector(state => state.entry)
  const entryData = useSelector((state) => state.input)

  const totalCost = entryData.reduce((sum, cost) => { return sum + (Number(cost.totalCost) || 0 )}, 0)
  const totalAddedFuel = entryData.reduce((sum, fuel) => { return sum + (Number(fuel.fuelAdded) || 0 )}, 0)
  const totalKM = entryData.reduce((sum, KM) => { return sum + (Number(KM.odometerReading) || 0 )}, 0)
  const entryCount = entryData.length
 
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
    
    if (typeof window !== 'undefined') {
      const savedData = localStorage.getItem("entryData");
      if (savedData) {
        try {
          const parsed = JSON.parse(savedData);
          if (Array.isArray(parsed) && parsed.length > 0) {
            dispatch({ type: "input/setInitialData", payload: parsed });
          }
        } catch (err) {
          console.error("Failed to parse saved entryData:", err);
        }
      }
    }
  }, [dispatch]);
  useEffect(() => {
    if (hydrated && typeof window !== 'undefined') {
      if (entryData.length > 0) {
        localStorage.setItem("entryData", JSON.stringify(entryData));
      }
    }
  }, [entryData, hydrated]);

  const chartData = entryData.map((entry, index) => {
    const prev = entryData[index - 1];
    const distance = prev ? entry.odometerReading - prev.odometerReading : 0;
    const efficiency = entry.fuelAdded ? (distance / entry.fuelAdded).toFixed(2) : 0;

    return {
      name: entry.date || `Entry ${index + 1}`,
      efficiency: Number(efficiency),
      fuelAdded: entry.fuelAdded,
      totalCost: entry.totalCost,
    };
  });
  
  if (!hydrated) {
    return null;
  }


 

  return (
    <div className="min-h-screen  bg-[#0a0f0a] from-green-950 via-green-900 to-green-950 text-white p-6" >
      {/* Header */}
      <header className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
            <Leaf className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-semibold">EcoDrive</span>
        </div>
        
        <nav className="flex items-center gap-8">
          <LayoutDashboard/>
          <a href="#" className="text-green-100 hover:text-white transition"> Dashboard </a>
          <Fuel/>
          <a href="/refuels" className="text-green-300 hover:text-white transition">Refuels</a>
          <Settings/>
          <a href="/profile" className="text-green-300 hover:text-white transition">Profile</a>
        </nav>
        
        <div className="flex items-center gap-4">
          <a href='/auth' className="w-10 h-10 bg-green-800 rounded-full flex items-center justify-center hover:bg-green-700 transition">
            <LogOut className="w-5 h-5" />
            
          </a>
          <button  onClick={logout} className="text-xl font-semibold" >Log out</button>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto">
        {/* Title and Add Button */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-4xl font-bold mb-2">Efficiency Dashboard</h1>
            <p className="text-green-300">Welcome back, see how your car is performing.</p>
          </div>
          <button onClick={() => dispatch(setNewEntry())} className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition">
            <Plus className="w-5 h-5" />
            Add New Entry
          </button>
          
        </div>

        {entry && <NewEntry/>}
        

        {/* Stats Grid */}
        {entryData.length > 0 ? ( 
          <>
        <div  className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-green-900/40 backdrop-blur rounded-2xl p-6 border border-green-800/50">
            <p className="text-green-300 text-sm mb-2">Total Added Fuel</p>
            <p className="text-4xl font-bold mb-1">{totalAddedFuel} L</p>
            
          </div>
          
          <div className="bg-green-900/40 backdrop-blur rounded-2xl p-6 border border-green-800/50">
            <p className="text-green-300 text-sm mb-2">Total Fuel Cost</p>
            <p className="text-4xl font-bold mb-1">{totalCost}€</p>
            
          </div>
          
          <div className="bg-green-900/40 backdrop-blur rounded-2xl p-6 border border-green-800/50">
            <p className="text-green-300 text-sm mb-2">Average Litre Price </p>
            <p className="text-4xl font-bold mb-1">{((totalAddedFuel) / (totalCost)).toFixed(2)} €</p>
            
          </div>
          
          <div className="bg-green-900/40 backdrop-blur rounded-2xl p-6 border border-green-800/50">
            <p className="text-green-300 text-sm mb-2">Total Kilometers</p>
            <p className="text-4xl font-bold mb-1">{totalKM} Km</p>
            
          </div>
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-2 gap-6">
          {/* Chart Section */}
          <div className="bg-green-900/40 backdrop-blur rounded-2xl p-6 border border-green-800/50">
            <div className="mb-6">
              <p className="text-green-300 text-sm mb-2">Fuel Efficiency Over Time</p>
             
            </div>
            
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <XAxis
                    dataKey="name"
                    stroke="#4ade80"
                    tick={{ fill: '#86efac', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="efficiency"
                    stroke="#22c55e"
                    strokeWidth={3}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right Section */}
          <div className="space-y-6">
            {/* Driving Score */}
            <div className="bg-green-900/40 backdrop-blur rounded-2xl p-6 border border-green-800/50">
              <p className="text-green-300 text-sm mb-4">Refuels Count</p>
              
              <div className="flex items-center justify-center mb-4">
                <div className="relative">
                  <svg className="w-40 h-40 transform -rotate-90">
                    <circle
                      cx="80"
                      cy="80"
                      r="70"
                      stroke="#1f4d2e"
                      strokeWidth="12"
                      fill="none"
                    />
                    <circle
                      cx="80"
                      cy="80"
                      r="70"
                      stroke="#22c55e"
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 70 * 0.8} ${2 * Math.PI * 70}`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-5xl font-bold">{entryCount}</span>
                    <span className="text-green-300 text-sm">out of 100</span>
                  </div>
                </div>
              </div>
              
    
            </div>

            {/* Recent Journeys */}
            
         {entryData.map((en) =>  
          en.notes && en.notes.length > 0 && (
             <div key={en.id} className="bg-green-900/40 backdrop-blur rounded-2xl p-6 border border-green-800/50">
              <p className="text-green-300 text-sm mb-2">Journey Notes</p>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between ">
                  <div>
                    <p className="font-semibold mb-2">{en.notes}</p>
                    <p className="text-green-300 text-sm">Litre Price {((en.fuelAdded) / (en.totalCost)).toFixed(2)} €</p>
                  </div>
                  <span className="text-green-400 font-semibold">{en.odometerReading} Km</span>

                </div> 
            </div>
            </div>
              ))}
          </div>
        </div>
        </>
        ) : (<div className="text-green-300 text-center text-lg mt-20">No entries yet</div>)}
      </div>
      
    </div>
    
  );
}