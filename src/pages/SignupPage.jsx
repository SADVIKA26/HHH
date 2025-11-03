import React, { useState } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { useNavigate } from 'react-router-dom';

export default function SignupPage(){
  const { sendOtpToEmail, verifyOtp } = useAppContext();
  const [email, setEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [devOtp, setDevOtp] = useState(null);
  const [code, setCode] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const send = async () => {
    if(!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){
      setMessage('Enter a valid email');
      return;
    }
    
    setIsLoading(true);
    try {
      const res = await sendOtpToEmail(email);
      if (res && res.success) {
        setOtpSent(true);
        setDevOtp(res.code);
        setMessage(res.code ? `OTP sent (dev-only): ${res.code}` : 'OTP sent to email');
      } else {
        setMessage(res?.message || 'Failed to send OTP');
      }
    } catch (error) {
      setMessage('Failed to send OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const verify = async () => {
    if (!code) {
      setMessage('Please enter the OTP');
      return;
    }
    
    setIsLoading(true);
    try {
      const res = await verifyOtp(email, code);
      if (!res.success) {
        setMessage(res.message || 'OTP invalid');
        return;
      }
      // success -> go profile setup
      navigate('/profile-setup');
    } catch (error) {
      setMessage('Verification failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = () => {
    setOtpSent(false);
    setCode('');
    setMessage('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-amber-50 flex items-center justify-center py-12 px-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md sm:max-w-lg p-8 sm:p-10 mx-auto">
        <div className="text-center mb-8">
          {/* small logo */}
          <div className="mx-auto mb-4 w-14 h-14 rounded-full bg-teal-600 flex items-center justify-center shadow-md">
            <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <path d="M12 2L2 7l10 5 10-5-10-5z" fill="currentColor" />
              <path d="M2 17l10 5 10-5" stroke="rgba(255,255,255,0.9)" strokeWidth="0" />
            </svg>
          </div>

          <h1 className="text-3xl font-bold text-teal-800 mb-2">Welcome to HelpHive</h1>
          <p className="text-gray-600">
            {otpSent 
              ? "We've sent a verification code to your email" 
              : "Join our community to find and offer help"}
          </p>
        </div>
        
        {!otpSent ? (
          <div className="space-y-6">
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="email">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
              />
            </div>
            
            {message && (
              <div className="text-red-500 text-sm text-center">{message}</div>
            )}
            
            <button
              onClick={send}
              disabled={isLoading}
              className={`w-full py-3 px-4 rounded-xl text-white font-medium transition ${
                isLoading 
                  ? 'bg-teal-400 cursor-not-allowed' 
                  : 'bg-teal-600 hover:bg-teal-700 active:bg-teal-800'
              }`}
            >
              {isLoading ? 'Sending OTP...' : 'Send Verification Code'}
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="otp">
                Verification Code
              </label>
              <input
                id="otp"
                type="text"
                value={code}
                onChange={e => setCode(e.target.value)}
                placeholder="Enter 6-digit code"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
              />
            </div>
            
            {message && (
              <div className="text-sm text-center">
                {devOtp ? (
                  <span className="text-teal-600 font-medium">{message}</span>
                ) : (
                  <span className="text-gray-600">{message}</span>
                )}
              </div>
            )}
            
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleResend}
                className="flex-1 py-3 px-4 rounded-xl text-teal-700 font-medium border border-teal-300 hover:bg-teal-50 transition"
              >
                Resend Code
              </button>
              <button
                onClick={verify}
                disabled={isLoading}
                className={`flex-1 py-3 px-4 rounded-xl text-white font-medium transition ${
                  isLoading 
                    ? 'bg-teal-400 cursor-not-allowed' 
                    : 'bg-teal-600 hover:bg-teal-700 active:bg-teal-800'
                }`}
              >
                {isLoading ? 'Verifying...' : 'Verify & Continue'}
              </button>
            </div>
          </div>
        )}
        
        <div className="mt-8 text-center text-sm text-gray-500">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </div>
      </div>
    </div>
  );
}