"use client"

import { Eye, EyeOff } from 'lucide-react'
import React from 'react'
import { signInWithGoogle } from '../../utils/supabase/actions'
import { useRouter } from 'next/navigation'
import {useDispatch, useSelector} from "react-redux"
import { setEmail, setPassword } from '@/app/states/emailSlice'
import { createClient } from '../../utils/supabase/client'
import toast, {} from "react-hot-toast"


const AuthForm = () => {
  const router = useRouter()
      const dispatch = useDispatch();
      const { email, password } = useSelector((state) => state.formSlice);
    
    async function handleSubmit(e) {
      e.preventDefault();
    const supabase = createClient();
    
  
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
  
    if (error) {
      toast.error(error.message)
      return;
    }
  
    toast.success("Successfully logged in");
    router.push("/");
  
  }
  return (
     <form onSubmit={handleSubmit}  className="space-y-5">
        <button 
        type='button'
        className="w-full bg-white hover:bg-green-100 text-gray-900 font-semibold py-3 rounded-lg transition transform hover:scale-[1.02] active:scale-[0.98]"
         onClick={signInWithGoogle}>Sign in with Google</button>
                <div>
                    
                  <label htmlFor="email" className="block text-gray-300 text-sm mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    onChange={(e) => dispatch(setEmail(e.target.value))}
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition"
                    
                  />
                </div>
    
                <div>
                  <label htmlFor="password" className="block text-gray-300 text-sm mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      
                     type='password'
                      value={password}
                      onChange={(e) => dispatch(setPassword(e.target.value))}
                      placeholder="Enter your password"
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition"
                      
                    />
                  </div>
                </div>
    
                <button
                  type="submit"
                 
                  className="w-full bg-green-500 hover:bg-green-600 text-gray-900 font-semibold py-3 rounded-lg transition transform hover:scale-[1.02] active:scale-[0.98]"
                >

                  Log In
                </button>
              </form>
  )
}

export default AuthForm
