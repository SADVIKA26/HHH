import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { id: 1, text: "Hi there! I'm your HelpHive assistant. How can I help you today?", isBot: true },
    { id: 2, text: "You can ask me about joining a local pod, finding help, or how kindness credits work.", isBot: true }
  ]);
  const [pods, setPods] = useState([
    { id: 1, name: "Tech Helpers", location: "Pune", x: "30%", y: "40%", members: 120 },
    { id: 2, name: "Student Support", location: "Hyderabad", x: "60%", y: "30%", members: 85 },
    { id: 3, name: "Senior Care", location: "Bangalore", x: "45%", y: "60%", members: 65 },
    { id: 4, name: "Parent Network", location: "Delhi", x: "70%", y: "50%", members: 95 },
    { id: 5, name: "Skill Share", location: "Mumbai", x: "20%", y: "70%", members: 110 }
  ]);
  const [kindnessCredits, setKindnessCredits] = useState(0);

  const joinPod = (podId) => {
    // In a real app, this would make an API call
    const pod = pods.find(p => p.id === podId);
    if (pod) {
      console.log(`Joined pod: ${pod.name}`);
      // Add to user's joined pods (in a real app, this would update user data)
      return true;
    }
    return false;
  };

  // ----- Simple localStorage-backed auth helpers -----
  const USERS_KEY = 'hh_users';

  const _getUsers = () => {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  };

  const _saveUsers = (users) => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  };

  const PROFILES_KEY = 'hh_profiles';
  
  const _getProfiles = () => {
    try {
      const raw = localStorage.getItem(PROFILES_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  };

  const _saveProfiles = (profiles) => {
    try {
      localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
    } catch (e) {
      console.warn('Failed to save profiles', e);
    }
  };

  const registerUser = (email, password) => {
    const users = _getUsers();
    const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) return { success: false, message: 'Email already registered' };
    const newUser = { email: email.toLowerCase(), password };
    users.push(newUser);
    _saveUsers(users);
    setUser({ email: newUser.email });
    return { success: true };
  };

  const loginUser = (email, password) => {
    const users = _getUsers();
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!found) return { success: false, message: 'No account for this email' };
    if (found.password !== password) return { success: false, message: 'Incorrect password' };
    setUser({ email: found.email });
    return { success: true };
  };

  const logoutUser = () => {
    setUser(null);
  };

  const setUserPassword = (email, password) => {
    const users = _getUsers();
    const userIndex = users.findIndex(u => u.email.toLowerCase() === email.toLowerCase());
    if (userIndex === -1) {
      // Create new user if not exists
      users.push({ email: email.toLowerCase(), password });
    } else {
      // Update existing user's password
      users[userIndex].password = password;
    }
    _saveUsers(users);
    return { success: true };
  };

  // OTP flows: call backend API (if configured) or fallback to local dev mock when server is unreachable
  const API_BASE = typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE ? import.meta.env.VITE_API_BASE : 'http://localhost:4000';

  const LOCAL_OTP_KEY = 'hh_local_otps';

  const _saveLocalOtp = (email, code) => {
    try {
      const raw = localStorage.getItem(LOCAL_OTP_KEY);
      const map = raw ? JSON.parse(raw) : {};
      map[email.toLowerCase()] = { code, expiresAt: Date.now() + 5 * 60 * 1000 };
      localStorage.setItem(LOCAL_OTP_KEY, JSON.stringify(map));
    } catch (err) {
      console.warn('Failed to save local OTP', err);
    }
  };

  const _consumeLocalOtp = (email) => {
    try {
      const raw = localStorage.getItem(LOCAL_OTP_KEY);
      const map = raw ? JSON.parse(raw) : {};
      const entry = map[email.toLowerCase()];
      if (!entry) return null;
      if (entry.expiresAt < Date.now()) {
        delete map[email.toLowerCase()];
        localStorage.setItem(LOCAL_OTP_KEY, JSON.stringify(map));
        return null;
      }
      // remove after consuming
      delete map[email.toLowerCase()];
      localStorage.setItem(LOCAL_OTP_KEY, JSON.stringify(map));
      return entry.code;
    } catch (err) {
      console.warn('Failed to consume local OTP', err);
      return null;
    }
  };

  const sendOtpToEmail = async (email) => {
    try {
      const res = await fetch(`${API_BASE}/api/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      return data;
    } catch (e) {
      // network/server unreachable -> fallback to local dev OTP so UI still works
      console.warn('sendOtpToEmail network error, using local fallback:', e.message);
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      _saveLocalOtp(email, code);
      return { success: true, code, warning: 'Local dev fallback (no server)' };
    }
  };

  const verifyOtp = async (email, code) => {
    try {
      const res = await fetch(`${API_BASE}/api/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code })
      });
      const data = await res.json();
      if (data.success) {
        // ensure user exists locally as well
        const users = _getUsers();
        let found = users.find(u => u.email.toLowerCase() === email.toLowerCase());
        if (!found) {
          found = { email: email.toLowerCase(), password: null };
          users.push(found);
          _saveUsers(users);
        }
        setUser({ email: email.toLowerCase() });
      }
      return data;
    } catch (e) {
      // server unreachable -> attempt to verify against local fallback
      console.warn('verifyOtp network error, checking local fallback:', e.message);
      const localCode = _consumeLocalOtp(email);
      if (localCode && localCode.toString() === code.toString()) {
        // ensure user exists locally as well
        const users = _getUsers();
        let found = users.find(u => u.email.toLowerCase() === email.toLowerCase());
        if (!found) {
          found = { email: email.toLowerCase(), password: null };
          users.push(found);
          _saveUsers(users);
        }
        setUser({ email: email.toLowerCase() });
        return { success: true, warning: 'Local dev verify' };
      }
      return { success: false, message: e.message || 'Network error' };
    }
  };

  const saveProfile = (email, profile) => {
    try {
      const profiles = _getProfiles();
      profiles[email.toLowerCase()] = profile;
      localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
      // update user state with profile name if available
      setUser(prev => ({ ...(prev || {}), email: email.toLowerCase(), name: profile.name || (prev && prev.name) }));
      return { success: true };
    } catch (e) { return { success: false, message: e.message }; }
  };


  const sendMessage = (messageText) => {
    if (!messageText.trim()) return;
    
    // Add user message
    const newUserMessage = {
      id: chatMessages.length + 1,
      text: messageText,
      isBot: false,
      timestamp: new Date()
    };
    
    setChatMessages(prev => [...prev, newUserMessage]);
    
    // Simulate bot response after a delay
    setTimeout(() => {
      const botResponses = [
        "That's a great question! Our AI matches you with trusted local helpers based on skills and proximity.",
        "To join a local pod, simply sign up and verify your location. Our AI will find the best community for you!",
        "Kindness Credits are earned when you help others. They build your reputation and unlock special community features.",
        "Safety is our priority. All members go through verification, and our trust system ensures reliable connections.",
        "Would you like me to help you find a specific type of help or connect you with local helpers?",
        "You can browse available help requests in your local pod or post your own request for assistance.",
        "Our verification system ensures all members are who they say they are, creating a safe environment for everyone."
      ];
      
      const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
      
      const newBotMessage = {
        id: chatMessages.length + 2,
        text: randomResponse,
        isBot: true,
        timestamp: new Date()
      };
      
      setChatMessages(prev => [...prev, newBotMessage]);
    }, 1000);
  };

  const value = {
    user,
    authModalOpen,
    setAuthModalOpen,
    setUser,
    isChatbotOpen,
    setIsChatbotOpen,
    chatMessages,
    setChatMessages,
    pods,
    setPods,
    kindnessCredits,
    setKindnessCredits,
    joinPod,
    sendMessage,
    // auth helpers
    registerUser,
    loginUser,
    logoutUser,
    setUserPassword,
    // OTP / profile
    sendOtpToEmail,
    verifyOtp,
    saveProfile
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};