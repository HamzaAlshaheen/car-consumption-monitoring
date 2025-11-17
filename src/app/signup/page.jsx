"use client"

import { Eye, EyeOff, Leaf, Check } from 'lucide-react';
import { useDispatch, useSelector } from "react-redux";
import { setEmail, setPassword } from "@/app/states/emailSlice";
import { createClient } from '../../../utils/supabase/client';
import { useRouter } from 'next/navigation';

export default function EcoDriveSignUp() {
    const router = useRouter()
    const dispatch = useDispatch();
    const { email, password } = useSelector((state) => state.formSlice);
  
  async function handleSubmit() {
  const supabase = createClient();
  

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    console.error("Signup error:", error.message);
    return;
  }

  console.log("User created:", data.user);
  router.push("/");

}



  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-800 via-green-900 to-gray-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Leaf className="w-6 h-6 text-green-500" />
            <span className="text-green-500 font-bold text-xl">EcoDrive</span>
          </div>
        </div>

        {/* Sign Up Card */}
        <div className="bg-gradient-to-b from-green-900/50 to-green-950/50 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-green-800/30">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-white mb-2">Create Your Account</h1>
            <p className="text-gray-400 text-sm">
              Start tracking your car's consumption and save money
            </p>
          </div>

          <div className="space-y-4">

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-gray-300 text-sm mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => dispatch(setEmail(e.target.value))}
                placeholder="your@example.com"
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-gray-300 text-sm mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type='password'
                  value={password}
                  onChange={(e) => dispatch(setPassword(e.target.value))}
                  placeholder="Enter a strong password"
                  className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition"
                  required
                />
              </div>
              
            </div>

            {/* Submit Button */}
            <button
            onClick={handleSubmit}
              className="w-full bg-green-500 hover:bg-green-600 text-gray-900 font-semibold py-3 rounded-lg transition transform hover:scale-[1.02] active:scale-[0.98] mt-6"
            >
              Create My Account
            </button>

            {/* Login Link */}
            <p className="text-center text-gray-400 text-sm mt-4">
              Already have an account?{' '}
              <a href="/auth" className="text-green-500 hover:text-green-400 transition">
                Log In
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}