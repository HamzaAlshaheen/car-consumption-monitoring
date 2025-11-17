"use client"


import React from 'react'

const Vehicles = () => {
  return (
     <div className="bg-[#0d150d] border border-gray-800 rounded-xl p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-white text-xl font-semibold">My Vehicles</h3>
                <button className="text-green-500 hover:text-green-400 text-sm font-medium transition-colors">
                  + Add New Vehicle
                </button>
              </div>

              <div className="bg-[#0a0f0a] border border-gray-800 rounded-xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-900/30 rounded-lg flex items-center justify-center">
                    
                  </div>
                  <div>
                    <h4 className="text-white font-medium">My Sedan</h4>
                    <p className="text-gray-400 text-sm">Honda Accord, 2021</p>
                  </div>
                </div>
                <button className="text-green-500 hover:text-green-400 text-sm font-medium transition-colors">
                  Manage Vehicle
                </button>
              </div>
            </div>

  )
}

export default Vehicles
