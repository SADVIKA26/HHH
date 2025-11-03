import React, { useState, useEffect, useMemo } from 'react';
import Sidebar from '../components/Sidebar';
import OfferModal from '../components/OfferModal';
import { useAppContext } from '../contexts/AppContext';
import styled from 'styled-components';

const PageContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #e0f7fa 0%, #f5fffa 100%);
  display: flex;
`;

const SidebarContainer = styled.div`
  width: ${props => props.collapsed ? '5rem' : '16rem'};
  background: linear-gradient(180deg, #008080 0%, #006666 100%);
  color: white;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
`;

const MainContent = styled.div`
  flex: 1;
  overflow: auto;
  padding: 2rem;
`;

const GridContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  
  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const Card = styled.div`
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 25px rgba(0, 128, 128, 0.1);
  padding: 2rem;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 30px rgba(0, 128, 128, 0.15);
  }
`;

const Title = styled.h2`
  color: #008080;
  font-size: 1.75rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
`;

const Button = styled.button`
  background: #008080;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 30px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: #006666;
    transform: translateY(-1px);
  }
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid #e0f7fa;
  border-radius: 30px;
  font-size: 0.95rem;
  transition: all 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: #008080;
    box-shadow: 0 0 0 2px rgba(0, 128, 128, 0.1);
  }
`;

const Select = styled.select`
  padding: 0.75rem 1rem;
  border: 2px solid #e0f7fa;
  border-radius: 30px;
  font-size: 0.95rem;
  background: white;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: #008080;
    box-shadow: 0 0 0 2px rgba(0, 128, 128, 0.1);
  }
`;

function Dashboard() {
  const { user } = useAppContext();
  const [offers, setOffers] = useState([]);
  const [requests, setRequests] = useState([]);
  const [isOfferOpen, setIsOfferOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [filterSkill, setFilterSkill] = useState('');
  const [filterPod, setFilterPod] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    // load sample data (mock)
    setRequests([
      {id:1, title:'Need tutoring in maths', skill:'Tutoring', distance:'2km', pod:'Student Support' },
      {id:2, title:'Looking for gardening help', skill:'Gardening', distance:'5km', pod:'Community Garden' },
      {id:3, title:'Help with computer setup', skill:'Tech Help', distance:'1km', pod:'Tech Helpers' },
      {id:4, title:'Need someone to walk my dog', skill:'Pet Care', distance:'3km', pod:'Animal Lovers' }
    ]);
    setOffers([
      {id:1, title:'Offer coding help', skill:'Coding', available:'Weekends'},
      {id:2, title:'Available for tutoring', skill:'Tutoring', available:'Evenings'}
    ]);
  }, []);

  const filteredRequests = useMemo(() => {
    return requests.filter(r => {
      const q = search.trim().toLowerCase();
      if (q) {
        if (!(r.title.toLowerCase().includes(q) || r.skill.toLowerCase().includes(q) || r.pod.toLowerCase().includes(q))) {
          return false;
        }
      }
      if (filterSkill && r.skill !== filterSkill) return false;
      if (filterPod && r.pod !== filterPod) return false;
      return true;
    });
  }, [requests, search, filterSkill, filterPod]);

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  if (!user) {
    return (
      <PageContainer>
        <div style={{ textAlign: 'center', padding: '2rem', color: '#718096' }}>
          Please sign up / login to access dashboard.
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <SidebarContainer collapsed={sidebarCollapsed}>
        <Sidebar collapsed={sidebarCollapsed} onToggle={toggleSidebar} />
      </SidebarContainer>
      <MainContent>
        <GridContainer>
          <Card>
            <div className="space-y-6">
              <Title>Help Requests</Title>
              
              <div className="flex flex-col space-y-4">
                <SearchInput
                  type="text"
                  placeholder="Search requests..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                
                <div className="grid grid-cols-2 gap-4">
                  <Select
                    value={filterSkill}
                    onChange={(e) => setFilterSkill(e.target.value)}
                  >
                    <option value="">Filter by Skill</option>
                    <option value="Tutoring">Tutoring</option>
                    <option value="Gardening">Gardening</option>
                    <option value="Tech Help">Tech Help</option>
                    <option value="Pet Care">Pet Care</option>
                  </Select>
                  
                  <Select
                    value={filterPod}
                    onChange={(e) => setFilterPod(e.target.value)}
                  >
                    <option value="">Filter by Pod</option>
                    <option value="Student Support">Student Support</option>
                    <option value="Community Garden">Community Garden</option>
                    <option value="Tech Helpers">Tech Helpers</option>
                    <option value="Animal Lovers">Animal Lovers</option>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                {filteredRequests.map(r => (
                  <div key={r.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition">
                    <h4 className="font-medium text-gray-900">{r.title}</h4>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <span className="px-2 py-1 bg-teal-100 text-teal-800 text-xs rounded-full">{r.skill}</span>
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">{r.pod}</span>
                      <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded-full">{r.distance}</span>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <button className="px-3 py-1 bg-teal-600 text-white text-sm rounded-lg hover:bg-teal-700 transition">
                        Offer Help
                      </button>
                      <button className="px-3 py-1 bg-gray-200 text-gray-800 text-sm rounded-lg hover:bg-gray-300 transition">
                        Learn More
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card>
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <Title>My Offers</Title>
                <Button onClick={() => setIsOfferOpen(true)}>Create Offer</Button>
              </div>
              
              {offers.length > 0 ? (
                <div className="space-y-4">
                  {offers.map(o => (
                    <div key={o.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition">
                      <h4 className="font-medium text-gray-900">{o.title}</h4>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="px-2 py-1 bg-teal-100 text-teal-800 text-xs rounded-full">{o.skill}</span>
                        <span className="px-2 py-1 bg-cream-200 text-cream-800 text-xs rounded-full">Available: {o.available}</span>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <button
                          style={{
                            background: '#008080',
                            color: 'white',
                            padding: '0.5rem 1rem',
                            borderRadius: '15px',
                            fontSize: '0.875rem',
                            border: 'none',
                            cursor: 'pointer'
                          }}
                        >
                          Edit
                        </button>
                        <button
                          style={{
                            background: '#f0f0f0',
                            color: '#4a5568',
                            padding: '0.5rem 1rem',
                            borderRadius: '15px',
                            fontSize: '0.875rem',
                            border: 'none',
                            cursor: 'pointer'
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '2rem', color: '#718096' }}>
                  <p style={{ marginBottom: '1rem' }}>You haven't offered any help yet</p>
                  <Button onClick={() => setIsOfferOpen(true)}>
                    Create Your First Offer
                  </Button>
                </div>
              )}
            </div>
          </Card>
        </GridContainer>
      </MainContent>
      
      <OfferModal 
        open={isOfferOpen} 
        onClose={() => setIsOfferOpen(false)} 
        onSave={(offer) => setOffers(prev => [offer, ...prev])} 
      />
    </PageContainer>
  );
}

export default Dashboard;