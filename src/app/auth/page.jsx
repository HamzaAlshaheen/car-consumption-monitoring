"use client"


import React from 'react';
import {Leaf } from 'lucide-react';
import AuthForm from '../../components/AuthForm';

export default function EcoDriveLogin() {

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-gray-900 flex items-center justify-center p-4">
      <div className="bg-green-950 rounded-3xl shadow-2xl overflow-hidden max-w-5xl w-full grid md:grid-cols-2">
        {/* Left Panel */}
        <div className="bg-gradient-to-br from-green-700 to-green-600 p-12 flex flex-col items-center justify-center text-white">
          <div className="mb-8">
            <svg
              width="240"
              height="180"
              viewBox="0 0 240 180"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-lg"
            >
              {/* Car Body */}
              <rect
                x="40"
                y="80"
                width="160"
                height="60"
                rx="8"
                stroke="currentColor"
                strokeWidth="3"
                fill="none"
              />
              {/* Car Roof */}
              <path
                d="M 70 80 L 90 50 L 150 50 L 170 80"
                stroke="currentColor"
                strokeWidth="3"
                fill="none"
              />
              {/* Windows */}
              <rect
                x="75"
                y="55"
                width="35"
                height="20"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
              <rect
                x="130"
                y="55"
                width="35"
                height="20"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
              {/* Front Light */}
              <circle cx="50" cy="110" r="6" fill="#FFA500" />
              {/* Back Wheels */}
              <circle
                cx="80"
                cy="145"
                r="18"
                stroke="currentColor"
                strokeWidth="3"
                fill="none"
              />
              <circle cx="80" cy="145" r="8" fill="currentColor" />
              {/* Front Wheels */}
              <circle
                cx="160"
                cy="145"
                r="18"
                stroke="currentColor"
                strokeWidth="3"
                fill="none"
              />
              <circle cx="160" cy="145" r="8" fill="currentColor" />
              {/* Door Handle */}
              <line
                x1="120"
                y1="100"
                x2="130"
                y2="100"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </div>
          <h2 className="text-3xl font-bold mb-3">Drive Smarter. Save More.</h2>
          <p className="text-green-100 text-center text-sm">
            Monitor your consumption, optimize your driving, and reduce your carbon footprint.
          </p>
        </div>

        {/* Right Panel */}
        <div className="bg-gray-900 p-12">
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-6">
              <Leaf className="w-5 h-5 text-green-500" />
              <span className="text-green-500 font-semibold">EcoDrive</span>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
            <p className="text-gray-400 text-sm">
              Log in to monitor your car's consumption and drive smarter.
            </p>
          </div>

         <AuthForm/>

          <p className="text-center text-gray-400 text-sm mt-6">
            Don't have an account?{' '}
            <a href="/signup" className="text-green-500 hover:text-green-400 transition">
              Sign Up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}