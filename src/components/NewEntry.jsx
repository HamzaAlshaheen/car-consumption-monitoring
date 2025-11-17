"use client";

import { Leaf, X } from 'lucide-react';
import {useSelector, useDispatch} from "react-redux";
import {resetNewEntry} from "../app/states/entrySlice"
import {addEntry} from "../app/states/inputSlice"
import toast from 'react-hot-toast';
import { useState } from 'react';

export default function NewEntry() {
  const dispatch = useDispatch()
  const entry = useSelector((state) => state.entry)



  const today = new Date().toLocaleDateString();

    const [formData, setFormData] = useState({
    date: "",
    odometerReading: "",
    fuelAdded: "",
    totalCost: "",
    notes: "",

  });

  const cancelEntry = () => {
    dispatch(resetNewEntry(entry))
  }

const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData((prev) => ({
    ...prev,        
    [name]: value,  
  }));
};

  const handleAddEntry = () => {
    dispatch(addEntry(formData))
    setFormData({
    date: "",
    odometerReading: "",
    fuelAdded: "",
    totalCost: "",
    notes: "",
  });
    cancelEntry()
    toast.success("successfully added")
  }





  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
      
      <div className="bg-[#0d3820] border border-green-900/30 rounded-2xl w-full max-w-2xl p-8 relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-semibold">Fuel Tracker</span>
          </div>
          <button 
            onClick={cancelEntry}
            className="w-8 h-8 bg-green-900/50 hover:bg-green-800 rounded-lg flex items-center justify-center transition"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Title and Description */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Add New Fuel Entry</h2>
          <p className="text-green-400 text-sm">
            Enter the details of your latest refuel to keep your records up to date.
          </p>
        </div>

        {/* Form */}
        <div className="space-y-6">
          {/* Date and Odometer Row */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Date
              </label>
              <input
                type="text"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full bg-[#0a2818] border border-green-900/30 rounded-lg px-4 py-3 text-white placeholder-green-700 focus:outline-none focus:border-green-600 transition"
                placeholder={`e.g., ${today}`}
              />
            </div>
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Odometer Reading
              </label>
              <input
                type="text"
                name="odometerReading"
                value={formData.odometerReading}
                onChange={handleChange}
                className="w-full bg-[#0a2818] border border-green-900/30 rounded-lg px-4 py-3 text-white placeholder-green-700 focus:outline-none focus:border-green-600 transition"
                placeholder="e.g., 55,240 Km"
              />
            </div>
          </div>

          {/* Fuel Added and Total Cost Row */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Fuel Added
              </label>
              <input
                type="text"
                name="fuelAdded"
                value={formData.fuelAdded}
                onChange={handleChange}
                className="w-full bg-[#0a2818] border border-green-900/30 rounded-lg px-4 py-3 text-white placeholder-green-700 focus:outline-none focus:border-green-600 transition"
                placeholder="e.g., 10 L"
              />
            </div>
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Total Cost
              </label>
              <input
                type="text"
                name="totalCost"
                value={formData.totalCost}
                onChange={handleChange}
                className="w-full bg-[#0a2818] border border-green-900/30 rounded-lg px-4 py-3 text-white placeholder-green-700 focus:outline-none focus:border-green-600 transition"
                placeholder="e.g., 45€ (Only Numbers)"
              />
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-white text-sm font-medium mb-2">
              Notes (Optional)
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={4}
              className="w-full bg-[#0a2818] border border-green-900/30 rounded-lg px-4 py-3 text-white placeholder-green-700 focus:outline-none focus:border-green-600 transition resize-none"
              placeholder="e.g., Used a discount coupon, fuel station was busy..."
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              onClick={cancelEntry}
              className="px-6 py-2.5 bg-[#1a4d2e] hover:bg-[#153d24] text-white rounded-lg font-medium transition"
            >
              Cancel
            </button>
            <button
              onClick={handleAddEntry}
              className="px-6 py-2.5 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition"
            >
              Save Entry
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}