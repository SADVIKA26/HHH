import React, { useEffect, useState } from 'react';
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

const InfoLabel = styled.div`
  color: #008080;
  font-weight: 600;
  margin-bottom: 0.25rem;
`;

const InfoValue = styled.div`
  background: #e0f7fa;
  color: #008080;
  border-radius: 8px;
  padding: 0.5rem 1rem;
  margin-bottom: 1rem;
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
  margin-top: 1.5rem;
  transition: all 0.2s;
  &:hover {
    background: #006666;
  }
`;

export default function Profile() {
  const { user } = useAppContext();
  const [profile, setProfile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || !user.email) {
      navigate('/signup');
      return;
    }
    // Load profile from localStorage
    const profiles = JSON.parse(localStorage.getItem('hh_profiles') || '{}');
    setProfile(profiles[user.email.toLowerCase()] || null);
  }, [user, navigate]);

  if (!profile) return <div className="p-8 text-center">Loading profile...</div>;

  return (
    <PageContainer>
      <Card>
        <Title>My Profile</Title>
        <Subtitle>Welcome, {profile.name}!</Subtitle>
        <InfoLabel>Email</InfoLabel>
        <InfoValue>{profile.email}</InfoValue>
        <InfoLabel>Location</InfoLabel>
        <InfoValue>{profile.location}</InfoValue>
        <InfoLabel>Age</InfoLabel>
        <InfoValue>{profile.age}</InfoValue>
        <InfoLabel>Skills (Can Help With)</InfoLabel>
        <InfoValue>
          {profile.skills && profile.skills.length > 0 ? profile.skills.join(', ') : 'None'}
        </InfoValue>
        <InfoLabel>Needs Help With</InfoLabel>
        <InfoValue>
          {profile.needHelp && profile.needHelp.length > 0 ? profile.needHelp.join(', ') : 'None'}
        </InfoValue>
        <Button onClick={() => navigate('/dashboard')}>Go to Dashboard</Button>
      </Card>
    </PageContainer>
  );
}
