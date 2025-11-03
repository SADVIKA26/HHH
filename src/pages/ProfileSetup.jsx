import React, { useState, useEffect } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const SKILLS = ["Tutoring", "Gardening", "Coding", "Counseling", "Cooking", "Transport", "Tech Help", "Childcare", "Elder Care", "Pet Care", "Cleaning", "Shopping", "Moving", "Legal Advice", "Financial Planning"];
const HELP_AREAS = ["Tutoring Need", "Home Help", "Tech Support", "Mental Health", "Elder Care", "Child Care", "Pet Care", "Moving Help", "Shopping Help", "Legal Help", "Financial Advice"];

const PageContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #e0f7fa 0%, #f5fffa 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
`;

const Card = styled.div`
  background: white;
  border-radius: 20px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1), 0 1px 3px rgba(0, 0, 0, 0.08);
  width: 100%;
  max-width: 540px;
  padding: 2.5rem 2rem;
  margin: 2rem auto;
`;

const Title = styled.h1`
  color: #008080;
  font-size: 2rem;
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
  border: 2px solid #e2e8f0;
  border-radius: 10px;
  font-size: 1rem;
  transition: all 0.2s;
  outline: none;
  margin-bottom: 1rem;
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
  background: #008080;
  cursor: pointer;
  margin-top: 1rem;
  transition: all 0.2s;
  &:hover {
    background: #006666;
  }
  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

const Label = styled.label`
  display: block;
  color: #008080;
  font-size: 0.95rem;
  font-weight: 500;
  margin-bottom: 0.5rem;
`;

const SectionTitle = styled.h2`
  color: #008080;
  font-size: 1.2rem;
  font-weight: 600;
  margin: 1.5rem 0 0.5rem 0;
`;

const SkillButton = styled.button`
  background: ${props => props.selected ? '#008080' : '#e0f7fa'};
  color: ${props => props.selected ? 'white' : '#008080'};
  border: none;
  border-radius: 999px;
  padding: 0.5rem 1.2rem;
  margin: 0.25rem 0.5rem 0.25rem 0;
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
  &:hover {
    background: #006666;
    color: white;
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

export default function ProfileSetup(){
  const { user, saveProfile, setUserPassword } = useAppContext();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [location, setLocation] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [skills, setSkills] = useState([]); // Skills to help others
  const [needHelp, setNeedHelp] = useState([]); // Areas where help is needed
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(()=>{
    if(!user || !user.email) navigate('/signup');
  },[user, navigate]);

  const toggleSkill = (s) => {
    setSkills(prev => prev.includes(s) ? prev.filter(x=>x!==s) : [...prev,s]);
  };

  const toggleNeedHelp = (area) => {
    setNeedHelp(prev => prev.includes(area) ? prev.filter(x => x !== area) : [...prev, area]);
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

    if(!password) {
      setMessage('Please set a password');
      return;
    }

    if(password !== confirmPassword) {
      setMessage('Passwords do not match');
      return;
    }

    if(password.length < 6) {
      setMessage('Password must be at least 6 characters long');
      return;
    }
    
    setIsLoading(true);
    try {
      // Set password first
      const pwdRes = await setUserPassword(user.email, password);
      if(!pwdRes.success) {
        setMessage(pwdRes.message || 'Failed to set password');
        return;
      }
      // Then save profile
      const profile = { 
        name, 
        age, 
        location, 
        skills,
        needHelp,
        email: user.email 
      };
      const res = await saveProfile(user.email, profile);
      if(!res.success) { 
        setMessage(res.message || 'Save failed'); 
        return; 
      }
      navigate('/profile');
    } catch (error) {
      setMessage('Failed to save profile. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
  <PageContainer>
    <Card>
      <Title>Set Up Your Profile</Title>
      <Subtitle>Let others know how you can help and what you need</Subtitle>
      {message && (
        <Message isError={message.toLowerCase().includes('fail') || message.toLowerCase().includes('invalid')}>
          {message}
        </Message>
      )}
      <Label>Email</Label>
      <Input type="text" value={user?.email || ''} disabled />
      <Label>Set Password *</Label>
      <Input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Choose a secure password" />
      <Label>Confirm Password *</Label>
      <Input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="Confirm your password" />
      <Label>Full Name *</Label>
      <Input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="John Doe" />
      <Label>Age *</Label>
      <Input type="number" value={age} onChange={e => setAge(e.target.value)} placeholder="25" min="13" max="120" />
      <Label>Location *</Label>
      <Input type="text" value={location} onChange={e => setLocation(e.target.value)} placeholder="City, Country" />
      <SectionTitle>I Can Help With</SectionTitle>
      <div style={{ marginBottom: '1rem' }}>
        {SKILLS.map(skill => (
          <SkillButton
            key={skill}
            type="button"
            selected={skills.includes(skill)}
            onClick={() => toggleSkill(skill)}
          >
            {skill}
          </SkillButton>
        ))}
      </div>
      <SectionTitle>I Need Help With</SectionTitle>
      <div style={{ marginBottom: '1.5rem' }}>
        {HELP_AREAS.map(area => (
          <SkillButton
            key={area}
            type="button"
            selected={needHelp.includes(area)}
            onClick={() => toggleNeedHelp(area)}
          >
            {area}
          </SkillButton>
        ))}
      </div>
      <Button onClick={save} disabled={isLoading}>
        {isLoading ? 'Saving...' : 'Complete Profile'}
      </Button>
    </Card>
  </PageContainer>
  );
}