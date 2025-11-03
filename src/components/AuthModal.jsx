import React, { useState } from 'react';
import styled from 'styled-components';
import { useAppContext } from '../contexts/AppContext';

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const Modal = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  width: 380px;
  max-width: 95%;
`;

const Title = styled.h3`
  margin: 0 0 1rem 0;
`;

const Row = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
`;

const Input = styled.input`
  padding: 0.6rem 0.75rem;
  border-radius: 6px;
  border: 1px solid #ddd;
`;

const Button = styled.button`
  background: #008080;
  color: white;
  border: none;
  padding: 0.6rem 0.75rem;
  border-radius: 6px;
  cursor: pointer;
`;

const LinkButton = styled.button`
  background: transparent;
  border: none;
  color: #008080;
  cursor: pointer;
`;

export default function AuthModal() {
  const { authModalOpen, setAuthModalOpen, registerUser, loginUser } = useAppContext();
  const [mode, setMode] = useState('login'); // login | signup | otp

  // signup flow state
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState(null);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');

  // login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  if (!authModalOpen) return null;

  const close = () => {
    setAuthModalOpen(false);
    setMode('login');
    setEmail('');
    setOtp('');
    setGeneratedOtp(null);
    setPassword('');
    setConfirmPassword('');
    setMessage('');
    setLoginEmail('');
    setLoginPassword('');
  };

  const startSignup = () => {
    setMode('signup');
    setMessage('');
  };

  const sendOtp = () => {
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setMessage('Please enter a valid email');
      return;
    }
    // generate 6 digit otp
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
    setMode('otp');
    setMessage(`OTP sent to ${email} (dev-only): ${code}`);
  };

  const verifyOtpAndRegister = () => {
    if (otp !== generatedOtp) {
      setMessage('Invalid OTP');
      return;
    }
    if (!password || password.length < 6) {
      setMessage('Password must be at least 6 characters');
      return;
    }
    if (password !== confirmPassword) {
      setMessage('Passwords do not match');
      return;
    }
    const res = registerUser(email, password);
    if (!res.success) {
      setMessage(res.message || 'Registration failed');
      return;
    }
    setMessage('Registered & logged in');
    setTimeout(close, 800);
  };

  const handleLogin = () => {
    if (!loginEmail || !loginPassword) {
      setMessage('Enter email and password');
      return;
    }
    const res = loginUser(loginEmail, loginPassword);
    if (!res.success) {
      setMessage(res.message || 'Login failed');
      return;
    }
    setMessage('Logged in');
    setTimeout(close, 600);
  };

  return (
    <Overlay onMouseDown={close}>
      <Modal onMouseDown={(e) => e.stopPropagation()}>
        {mode === 'login' && (
          <>
            <Title>Login</Title>
            <Row>
              <label>Gmail</label>
              <Input value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} placeholder="you@gmail.com" />
            </Row>
            <Row>
              <label>Password</label>
              <Input type="password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} />
            </Row>
            <Row>
              <Button onClick={handleLogin}>Login</Button>
            </Row>
            <Row>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <small>Don't have an account?</small>
                  <br />
                  <LinkButton onClick={startSignup}>Sign up</LinkButton>
                </div>
                <div>
                  <small style={{ color: 'red' }}>{message}</small>
                </div>
              </div>
            </Row>
          </>
        )}

        {mode === 'signup' && (
          <>
            <Title>Sign up</Title>
            <Row>
              <label>Gmail</label>
              <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@gmail.com" />
            </Row>
            <Row>
              <Button onClick={sendOtp}>Send OTP</Button>
            </Row>
            <Row>
              <small style={{ color: 'red' }}>{message}</small>
            </Row>
          </>
        )}

        {mode === 'otp' && (
          <>
            <Title>Verify OTP & Set Password</Title>
            <Row>
              <label>OTP (dev visible)</label>
              <Input value={otp} onChange={(e) => setOtp(e.target.value)} />
            </Row>
            <Row>
              <label>New password</label>
              <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </Row>
            <Row>
              <label>Confirm password</label>
              <Input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
            </Row>
            <Row>
              <Button onClick={verifyOtpAndRegister}>Create account</Button>
            </Row>
            <Row>
              <small style={{ color: 'red' }}>{message}</small>
            </Row>
          </>
        )}

      </Modal>
    </Overlay>
  );
}
