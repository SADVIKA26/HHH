import React, { useState, useEffect } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { useNavigate } from 'react-router-dom';

const SKILLS = ["Tutoring", "Gardening", "Coding", "Counseling", "Cooking", "Transport", "Tech Help", "Childcare", "Elder Care", "Pet Care", "Cleaning", "Shopping", "Moving", "Legal Advice", "Financial Planning"];

export default function ProfileSetup(){
  const { user, saveProfile } = useAppContext();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [location, setLocation] = useState('');
  const [bio, setBio] = useState('');
  const [skills, setSkills] = useState([]);
  const [howHelp, setHowHelp] = useState('');
  const [whatNeed, setWhatNeed] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(()=>{
    if(!user || !user.email) navigate('/signup');
  },[user, navigate]);

  const toggleSkill = (s) => {
    setSkills(prev => prev.includes(s) ? prev.filter(x=>x!==s) : [...prev,s]);
  };

  const save = async () => {
    if(!name) { 
      setMessage('Please enter your name'); 
      return; 
    }
    
    if(!age || isNaN(age) || age < 13 || age > 120) {
      setMessage('Please enter a valid age (13-120)'); 
      return; 
    }
    
    if(!location) { 
      setMessage('Please enter your location'); 
      return; 
    }
    
    setIsLoading(true);
    try {
      const profile = { name, age, location, bio, skills, howHelp, whatNeed };
      const res = saveProfile(user.email, profile);
      if(!res.success) { 
        setMessage(res.message || 'Save failed'); 
        return; 
      }
      navigate('/dashboard');
    } catch (error) {
      setMessage('Failed to save profile. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cream-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 pt-6">
          <h1 className="text-3xl font-bold text-teal-800 mb-2">Complete Your Profile</h1>
          <p className="text-gray-600">Tell us about yourself to get the most out of HelpHive</p>
        </div>
        
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Basic Info Section */}
            <div className="md:col-span-2">
              <h2 className="text-xl font-semibold text-teal-700 mb-4">Basic Information</h2>
            </div>
            
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="name">
                Full Name *
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="age">
                  Age *
                </label>
                <input
                  id="age"
                  type="number"
                  value={age}
                  onChange={e => setAge(e.target.value)}
                  placeholder="25"
                  min="13"
                  max="120"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
                />
              </div>
              
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="location">
                  Location *
                </label>
                <input
                  id="location"
                  type="text"
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                  placeholder="City, Country"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
                />
              </div>
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="bio">
                Short Bio
              </label>
              <textarea
                id="bio"
                value={bio}
                onChange={e => setBio(e.target.value)}
                placeholder="Tell us a little about yourself..."
                rows="3"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
              />
            </div>
            
            {/* Skills & Interests Section */}
            <div className="md:col-span-2 mt-6">
              <h2 className="text-xl font-semibold text-teal-700 mb-4">Skills & Interests</h2>
              <p className="text-gray-600 text-sm mb-4">Select all that apply (you can select multiple)</p>
              
              <div className="flex flex-wrap gap-2">
                {SKILLS.map(skill => (
                  <button
                    key={skill}
                    onClick={() => toggleSkill(skill)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                      skills.includes(skill)
                        ? 'bg-teal-600 text-white'
                        : 'bg-cream-200 text-teal-800 hover:bg-cream-300'
                    }`}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Help Sections */}
            <div className="md:col-span-2 mt-6">
              <h2 className="text-xl font-semibold text-teal-700 mb-4">How You Can Help</h2>
              <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="howHelp">
                What skills or services can you offer to others?
              </label>
              <textarea
                id="howHelp"
                value={howHelp}
                onChange={e => setHowHelp(e.target.value)}
                placeholder="I can help with tutoring math, gardening, cooking..."
                rows="3"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
              />
            </div>
            
            <div className="md:col-span-2">
              <h2 className="text-xl font-semibold text-teal-700 mb-4">What Help You Need</h2>
              <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="whatNeed">
                What kind of help are you typically looking for?
              </label>
              <textarea
                id="whatNeed"
                value={whatNeed}
                onChange={e => setWhatNeed(e.target.value)}
                placeholder="I need help with tech support, moving furniture..."
                rows="3"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
              />
            </div>
          </div>
          
          {message && (
            <div className="mb-6 text-center text-red-500 font-medium">{message}</div>
          )}
          
          <div className="flex justify-center">
            <button
              onClick={save}
              disabled={isLoading}
              className={`px-8 py-3 rounded-xl text-white font-medium transition ${
                isLoading 
                  ? 'bg-teal-400 cursor-not-allowed' 
                  : 'bg-teal-600 hover:bg-teal-700 active:bg-teal-800'
              }`}
            >
              {isLoading ? 'Saving...' : 'Save & Continue to Dashboard'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}