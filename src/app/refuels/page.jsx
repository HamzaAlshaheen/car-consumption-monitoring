"use client";

import { useSelector, useDispatch } from "react-redux";
import { setNewEntry } from "../states/entrySlice";
import { deleteEntry } from "../states/inputSlice";
import { Edit2, Trash2 } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import NewEntry from "@/components/NewEntry";
import { useEffect, useState } from "react";

function Refuels() {
  const dispatch = useDispatch();
  const entry = useSelector((state) => state.entry);
  const entryData = useSelector((state) => state.input);

  const handleDeleteRefuels = (id) => {
    dispatch(deleteEntry(id));
  };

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

  return (
    <div className="flex min-h-screen bg-[#0a0f0a]">
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 min-h-screen bg-gradient-to-br from-[#0a1f0a] to-[#0f2910] overflow-x-hidden">
        <div className="w-full px-6 py-8">
          {/* Header */}
             <h2 className="text-white text-4xl font-bold mb-8">
            Refuel History
          </h2>
          <div className="flex justify-between items-center mb-8">
            <button
              onClick={() => dispatch(setNewEntry())}
              className="px-4 py-2 bg-green-500 hover:bg-green-600 text-black font-semibold rounded-lg transition-colors"
            >
              Add New Refuel
            </button>
          </div>

          {entry && <NewEntry />}

       

          {/* Table Card */}
          <div className="bg-[#0d2d0d] border border-green-900/30 rounded-xl p-6">
            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-green-900/30">
                    <th className="px-4 py-3 text-left text-gray-400 font-medium">
                      Date
                    </th>
                    <th className="px-4 py-3 text-left text-gray-400 font-medium">
                      Odometer
                    </th>
                    <th className="px-4 py-3 text-left text-gray-400 font-medium">
                      Fuel Added 
                    </th>
                    <th className="px-4 py-3 text-left text-gray-400 font-medium">
                      Total Cost 
                    </th>
                    <th className="px-4 py-3 text-left text-gray-400 font-medium">
                      Notes
                    </th>
                    <th className="px-4 py-3 text-left text-gray-400 font-medium">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {entryData.map((refuel) => (
                    <tr
                      key={refuel.id}
                      className="border-b border-green-900/20 hover:bg-green-900/10 transition-colors"
                    >
                      <td className="px-4 py-4 text-white">{refuel.date}</td>
                      <td className="px-4 py-4 text-white">
                        {refuel.odometerReading} km
                      </td>
                      <td className="px-4 py-4 text-white">
                        {refuel.fuelAdded} L
                      </td>
                      <td className="px-4 py-4 text-white">
                        {refuel.totalCost} €
                      </td>
                      <td className="px-4 py-4 text-white">
                        {refuel.notes || "-"}
                      </td>

                      <td className="px-4 py-4 flex gap-2">

                        <button
                          onClick={() => handleDeleteRefuels(refuel.id)}
                          className="p-1.5 bg-red-900/30 hover:bg-red-900/50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {entryData.length === 0 && (
                <p className="text-gray-400 text-center py-6">
                  No refuels added yet.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Refuels;
