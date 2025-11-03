import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import OfferModal from '../components/OfferModal';
import { useAppContext } from '../contexts/AppContext';

export default function Dashboard(){
  const { user } = useAppContext();
  const [offers, setOffers] = useState([]);
  const [requests, setRequests] = useState([]);
  const [isOfferOpen, setIsOfferOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [filterSkill, setFilterSkill] = useState('');
  const [filterPod, setFilterPod] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(()=>{
    // load sample data (mock)
    setRequests([
      {id:1,title:'Need tutoring in maths', skill:'Tutoring', distance:'2km', pod:'Student Support' },
      {id:2,title:'Looking for gardening help', skill:'Gardening', distance:'5km', pod:'Community Garden' },
      {id:3,title:'Help with computer setup', skill:'Tech Help', distance:'1km', pod:'Tech Helpers' },
      {id:4,title:'Need someone to walk my dog', skill:'Pet Care', distance:'3km', pod:'Animal Lovers' }
    ]);
    setOffers([
      {id:1,title:'Offer coding help', skill:'Coding', available:'Weekends'},
      {id:2,title:'Available for tutoring', skill:'Tutoring', available:'Evenings'}
    ]);
  },[]);

  if(!user) return <div className="p-6">Please sign up / login to access dashboard.</div>;

  const filteredRequests = requests.filter(r=>{
    const q = search.trim().toLowerCase();
    if(q){
      if(!(r.title.toLowerCase().includes(q) || r.skill.toLowerCase().includes(q) || r.pod.toLowerCase().includes(q))) return false;
    }
    if(filterSkill && r.skill !== filterSkill) return false;
    if(filterPod && r.pod !== filterPod) return false;
    return true;
  });

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="flex h-screen bg-cream-50">
      {/* Sidebar */}
      <div className={`${sidebarCollapsed ? 'w-20' : 'w-64'} bg-teal-700 text-white transition-all duration-300 flex flex-col`}>
        <Sidebar collapsed={sidebarCollapsed} onToggle={toggleSidebar} />
      </div>
      
      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Find Help Section */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <h2 className="text-2xl font-bold text-teal-800">Find Help</h2>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    placeholder="Search by skill, title..."
                    value={search}
                    onChange={e=>setSearch(e.target.value)}
                    className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                  <select 
                    value={filterSkill} 
                    onChange={e=>setFilterSkill(e.target.value)}
                    className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  >
                    <option value="">All skills</option>
                    <option>Tutoring</option>
                    <option>Gardening</option>
                    <option>Coding</option>
                    <option>Tech Help</option>
                    <option>Pet Care</option>
                  </select>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800">Recent Requests</h3>
                {filteredRequests.length > 0 ? (
                  filteredRequests.map(r => (
                    <div key={r.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition">
                      <h4 className="font-medium text-gray-900">{r.title}</h4>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="px-2 py-1 bg-teal-100 text-teal-800 text-xs rounded-full">{r.skill}</span>
                        <span className="px-2 py-1 bg-cream-200 text-cream-800 text-xs rounded-full">{r.distance}</span>
                        <span className="px-2 py-1 bg-light-blue-100 text-light-blue-800 text-xs rounded-full">{r.pod}</span>
                      </div>
                      <button className="mt-3 px-3 py-1 bg-teal-600 text-white text-sm rounded-lg hover:bg-teal-700 transition">
                        Offer Help
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    No requests found matching your criteria
                  </div>
                )}
              </div>
            </div>
            
            {/* Offer Help Section */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-teal-800">Offer Help</h2>
                <button 
                  onClick={()=> setIsOfferOpen(true)}
                  className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition flex items-center gap-2"
                >
                  <span>+ Offer Help</span>
                </button>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800">Your Offers</h3>
                {offers.length > 0 ? (
                  offers.map(o => (
                    <div key={o.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition">
                      <h4 className="font-medium text-gray-900">{o.title}</h4>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="px-2 py-1 bg-teal-100 text-teal-800 text-xs rounded-full">{o.skill}</span>
                        <span className="px-2 py-1 bg-cream-200 text-cream-800 text-xs rounded-full">Available: {o.available}</span>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <button className="px-3 py-1 bg-teal-600 text-white text-sm rounded-lg hover:bg-teal-700 transition">
                          Edit
                        </button>
                        <button className="px-3 py-1 bg-gray-200 text-gray-800 text-sm rounded-lg hover:bg-gray-300 transition">
                          Delete
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500 mb-4">You haven't offered any help yet</p>
                    <button 
                      onClick={()=> setIsOfferOpen(true)}
                      className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition"
                    >
                      Create Your First Offer
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <OfferModal open={isOfferOpen} onClose={()=>setIsOfferOpen(false)} onSave={(offer)=> setOffers(prev=>[offer,...prev])} />
    </div>
  );
}