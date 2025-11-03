import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';
import Header from './components/Header';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import Pods from './components/Pods';
import Testimonials from './components/Testimonials';
import ChatbotDemo from './components/ChatbotDemo';
import Impact from './components/Impact';
import About from './components/About';
import Footer from './components/Footer';
import FloatingChatbot from './components/FloatingChatbot';
import SignupPage from './pages/SignupPage';
import ProfileSetup from './pages/ProfileSetup';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="App">
          <Header />
          <Routes>
            <Route path="/" element={
              <>
                <Hero />
                <HowItWorks />
                <Features />
                <Pods />
                <Testimonials />
                <ChatbotDemo />
                <Impact />
                <About />
              </>
            } />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/profile-setup" element={<ProfileSetup />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/features" element={<Features />} />
            <Route path="/pods" element={<Pods />} />
            <Route path="/chatbot" element={<ChatbotDemo />} />
            <Route path="/impact" element={<Impact />} />
            <Route path="/about" element={<About />} />
          </Routes>
          <Footer />
          <FloatingChatbot />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;