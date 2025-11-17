
import Sidebar from "../../components/Sidebar"
import { createClientForServer } from '../../../utils/supabase/server';
import Vehicles from "@/components/Vehicles";
 async function App() {
  const supabase = await createClientForServer( )   
  const session = await supabase.auth.getUser()
  console.log(session.data.user)
  
  const user = session.data.user

  return (
    <div className="flex min-h-screen bg-[#0a0f0a]">
    <Sidebar/>

      <main className="flex-1 p-8">
        <div className="max-w-6xl">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-white text-4xl font-semibold mb-2">Profile
              </h2>
              <p className="text-gray-400">Manage your profile</p>
            </div>
            <a href="/auth" className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors">
              Log out
            </a>
          </div>

          <div className="bg-[#0d150d] border border-gray-800 rounded-xl p-6 mb-6">
            <div className="flex items-center gap-4">
              <img
                src={user.user_metadata.avatar_url}
                alt="Profile"
                className="w-20 h-20 rounded-full object-cover"
              />
              <div>
                <h3 className="text-white text-xl font-semibold">{user.full_name}</h3>
                <p className="text-gray-400">{user.email}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#0d150d] border border-gray-800 rounded-xl p-6">
              <h3 className="text-white text-xl font-semibold mb-6 pb-3 border-b border-gray-800">User Information</h3>

              <div className="space-y-6">
                <label htmlFor="" className="text-white">Name</label>
                <div className=" text-white bg-[#0a0f0a] border border-gray-800 rounded-xl p-4 flex items-center justify-between">
                  {user.user_metadata?.full_name
                ? user.user_metadata.name
                : user.user_metadata.email}
                </div >

                <label htmlFor="" className="text-white">Full name</label>
                  
                <div className=" text-white bg-[#0a0f0a] border border-gray-800 rounded-xl p-4 flex items-center justify-between">
                  {user.user_metadata?.full_name
                    ? user.user_metadata.full_name
                    : user.user_metadata.email}
                </div>

                
              </div>
            </div>

            <Vehicles/>

            <div className="bg-[#0d150d] border border-gray-800 rounded-xl p-6 lg:col-span-2">
              <h3 className="text-white text-xl font-semibold mb-6 pb-3 border-b border-gray-800">Application Settings</h3>

              <div className="space-y-6">
                <div>
                  <label className="block text-gray-300 text-sm mb-2">Measurement Units</label>
                  <select
                    
                    className="w-full px-4 py-2.5 bg-[#0a0f0a] border border-green-800/50 rounded-lg text-white focus:outline-none focus:border-green-600 transition-colors appearance-none cursor-pointer"
                  >
                    <option value="L/100km">L/100km</option>
                    <option value="MPG (US)">MPG (US)</option>
                    <option value="MPG (UK)">MPG (UK)</option>
                    <option value="km/L">km/L</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-300 text-sm mb-2">Currency</label>
                  <select
                   
                    className="w-full px-4 py-2.5 bg-[#0a0f0a] border border-green-800/50 rounded-lg text-white focus:outline-none focus:border-green-600 transition-colors appearance-none cursor-pointer"
                  >
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="GBP">GBP</option>
                    <option value="CAD">CAD</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
