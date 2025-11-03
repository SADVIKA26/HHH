import React, { useState } from 'react';

const SKILLS = ["Tutoring", "Gardening", "Coding", "Counseling", "Cooking", "Transport", "Tech Help", "Childcare", "Elder Care", "Pet Care", "Cleaning", "Shopping", "Moving", "Legal Advice", "Financial Planning"];

export default function OfferModal({ open, onClose, onSave }) {
  const [title, setTitle] = useState('');
  const [skill, setSkill] = useState('');
  const [description, setDescription] = useState('');
  const [available, setAvailable] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !skill || !description || !available) return;
    
    const newOffer = {
      id: Date.now(),
      title,
      skill,
      description,
      available
    };
    
    onSave(newOffer);
    resetForm();
    onClose();
  };

  const resetForm = () => {
    setTitle('');
    setSkill('');
    setDescription('');
    setAvailable('');
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-teal-800">Offer Help</h2>
            <button 
              onClick={() => {
                resetForm();
                onClose();
              }}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="title">
                Title *
              </label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What help can you offer?"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
                required
              />
            </div>
            
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="skill">
                Skill Category *
              </label>
              <select
                id="skill"
                value={skill}
                onChange={(e) => setSkill(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
                required
              >
                <option value="">Select a skill</option>
                {SKILLS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="description">
                Description *
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the help you can provide..."
                rows="3"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
                required
              />
            </div>
            
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="available">
                Availability *
              </label>
              <input
                id="available"
                type="text"
                value={available}
                onChange={(e) => setAvailable(e.target.value)}
                placeholder="e.g., Weekends, Evenings, Flexible"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
                required
              />
            </div>
            
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={() => {
                  resetForm();
                  onClose();
                }}
                className="flex-1 py-3 px-4 rounded-xl text-gray-700 font-medium border border-gray-300 hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-3 px-4 rounded-xl text-white font-medium bg-teal-600 hover:bg-teal-700 transition"
              >
                Post Offer
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}