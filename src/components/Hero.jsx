import React from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

const HeroSection = styled.section`
  background: linear-gradient(135deg, #e0f7fa 0%, #f5fffa 100%);
  padding: 5rem 2rem;
  text-align: center;
`;

const Headline = styled.h1`
  font-size: 3rem;
  color: #008080;
  margin-bottom: 1rem;
`;

const Subtext = styled.p`
  font-size: 1.2rem;
  color: #333;
  margin-bottom: 2rem;
`;

const ButtonsContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
`;

const PrimaryButton = styled.button`
  background-color: #008080;
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 30px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
`;

const SecondaryButton = styled.button`
  background-color: transparent;
  color: #008080;
  border: 2px solid #008080;
  padding: 1rem 2rem;
  border-radius: 30px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
`;

const Hero = () => {
  const navigate = useNavigate();
  
  return (
    <HeroSection>
      <Headline>Find Help. Offer Help. Build Trust.</Headline>
      <Subtext>AI-powered local connections built on kindness and credibility.</Subtext>
      <ButtonsContainer>
        <PrimaryButton onClick={() => navigate('/signup')}>Join Your Local Pod</PrimaryButton>
        <SecondaryButton>Try the AI Chatbot</SecondaryButton>
      </ButtonsContainer>
    </HeroSection>
  );
};

export default Hero;