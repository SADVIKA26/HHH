import React from 'react';

const menuItems = [
  { emoji: '🏘️', label: 'Verified Local Pods' },
  { emoji: '🔗', label: 'Mutual Connections' },
  { emoji: '💼', label: 'Skills Profile' },
  { emoji: '🪪', label: 'Vouching History' },
  { emoji: '💖', label: 'Kindness Credits' },
  { emoji: '🧠', label: 'Smart Matching' }
];

export default function Sidebar({ collapsed = false, onToggle }) {
  return (
    <div className="flex flex-col h-full">
      {/* Sidebar Header */}
      <div className="p-4 border-b border-teal-600">
        {!collapsed ? (
          <h1 className="text-xl font-bold text-white">HelpHive</h1>
        ) : (
          <div className="text-xl text-center">🏘️</div>
        )}
      </div>
      
      {/* Menu Items */}
      <div className="flex-1 py-4">
        <div className={`grid ${collapsed ? 'grid-cols-1 gap-6' : 'grid-cols-1 gap-2'} px-2`}>
          {menuItems.map((item, index) => (
            <div 
              key={index}
              className={`flex items-center p-3 rounded-lg cursor-pointer hover:bg-teal-600 transition ${
                collapsed ? 'justify-center' : 'justify-start'
              }`}
            >
              <span className="text-xl">{item.emoji}</span>
              {!collapsed && (
                <span className="ml-3 text-sm font-medium">{item.label}</span>
              )}
            </div>
          ))}
        </div>
      </div>
      
      {/* Collapse Button */}
      <div className="p-4 border-t border-teal-600">
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-teal-600 transition"
        >
          <span className="text-xl">{collapsed ? '→' : '←'}</span>
          {!collapsed && (
            <span className="ml-3 text-sm font-medium">Collapse</span>
          )}
        </button>
      </div>
    </div>
  );
}