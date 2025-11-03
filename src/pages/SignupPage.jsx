import React, { useState } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const PageContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #e0f7fa 0%, #f5fffa 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
`;

const SignupCard = styled.div`
  background: white;
  border-radius: 20px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1), 0 1px 3px rgba(0, 0, 0, 0.08);
  width: 100%;
  max-width: 480px;
  padding: 2.5rem;
  transition: transform 0.2s;
  
  &:hover {
    transform: translateY(-2px);
  }
`;

const Title = styled.h1`
  color: #008080;
  font-size: 2.25rem;
  font-weight: bold;
  text-align: center;
  margin-bottom: 0.5rem;
`;

const Subtitle = styled.p`
  color: #666;
  text-align: center;
  margin-bottom: 2rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid ${props => props.error ? '#ff6b6b' : '#e2e8f0'};
  border-radius: 10px;
  font-size: 1rem;
  transition: all 0.2s;
  outline: none;
  
  &:focus {
    border-color: #008080;
    box-shadow: 0 0 0 3px rgba(0, 128, 128, 0.1);
  }
`;

const Button = styled.button`
  width: 100%;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 600;
  color: white;
  background: ${props => props.secondary ? 'transparent' : '#008080'};
  border: ${props => props.secondary ? '2px solid #008080' : 'none'};
  color: ${props => props.secondary ? '#008080' : 'white'};
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background: ${props => props.secondary ? 'rgba(0, 128, 128, 0.1)' : '#006666'};
  }
  
  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

const Message = styled.div`
  text-align: center;
  margin: 1rem 0;
  padding: 0.75rem;
  border-radius: 8px;
  background: ${props => props.isError ? '#fff5f5' : '#f0fff4'};
  color: ${props => props.isError ? '#c53030' : '#2f855a'};
`;

const ButtonGroup = styled.div`
  display: grid;
  grid-template-columns: ${props => props.cols || '1fr'};
  gap: 1rem;
  margin-top: 1.5rem;
`;

const Label = styled.label`
  display: block;
  color: #4a5568;
  font-size: 0.875rem;
  font-weight: 500;
  margin-bottom: 0.5rem;
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Terms = styled.p`
  text-align: center;
  color: #718096;
  font-size: 0.875rem;
  margin-top: 1.5rem;
`;

export default function SignupPage() {
  const { sendOtpToEmail, verifyOtp, loginUser } = useAppContext();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [code, setCode] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLogin, setIsLogin] = useState(false);
  const navigate = useNavigate();

  const send = async () => {
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setMessage('Enter a valid email');
      return;
    }

    setIsLoading(true);
    try {
      const res = await sendOtpToEmail(email);
      if (res && res.success) {
        setOtpSent(true);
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

  const handleLogin = async () => {
    if (!email || !password) {
      setMessage('Please enter both email and password');
      return;
    }

    setIsLoading(true);
    try {
      const res = await loginUser(email, password);
      if (res && res.success) {
        navigate('/dashboard');
      } else {
        setMessage(res?.message || 'Invalid email or password');
      }
    } catch (error) {
      setMessage('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageContainer>
      <SignupCard>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            width: '48px',
            height: '48px',
            margin: '0 auto 1.5rem',
            color: '#008080'
          }}
        >
          <path d="M12 2L2 7l10 5 10-5-10-5z" fill="currentColor" />
          <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="2" />
        </svg>

        <Title>Welcome to HelpHive</Title>
        <Subtitle>
          {otpSent
            ? "We've sent a verification code to your email"
            : isLogin
            ? "Log in to your account"
            : "Create your account"}
        </Subtitle>

        {message && (
          <Message isError={message.toLowerCase().includes('failed') || message.toLowerCase().includes('invalid')}>
            {message}
          </Message>
        )}

        {otpSent ? (
          <FormGroup>
            <Label>Verification Code</Label>
            <Input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Enter the verification code"
            />
            <ButtonGroup>
              <Button onClick={verify} disabled={isLoading}>
                {isLoading ? 'Verifying...' : 'Verify Code'}
              </Button>
              <Button onClick={handleResend} secondary disabled={isLoading}>
                Resend Code
              </Button>
            </ButtonGroup>
          </FormGroup>
        ) : (
          <>
            <FormGroup>
              <Label>Email</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
              />
            </FormGroup>

            {isLogin && (
              <FormGroup>
                <Label>Password</Label>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                />
              </FormGroup>
            )}

            <ButtonGroup>
              <Button onClick={isLogin ? handleLogin : send} disabled={isLoading}>
                {isLoading
                  ? isLogin
                    ? 'Logging in...'
                    : 'Sending verification code...'
                  : isLogin
                  ? 'Log In'
                  : 'Create account'}
              </Button>
            </ButtonGroup>

            <Terms>
              {isLogin ? (
                <>
                  Don't have an account?{' '}
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setIsLogin(false);
                      setMessage('');
                    }}
                    style={{ color: '#008080', textDecoration: 'none' }}
                  >
                    Sign up
                  </a>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setIsLogin(true);
                      setMessage('');
                    }}
                    style={{ color: '#008080', textDecoration: 'none' }}
                  >
                    Log in
                  </a>
                </>
              )}
            </Terms>
          </>
        )}
      </SignupCard>
    </PageContainer>
  );
}