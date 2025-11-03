import React, { useState } from 'react';
import styled from 'styled-components';

const Section = styled.section`
  padding: 5rem 2rem;
  background: linear-gradient(135deg, #f5fffa 0%, #e0f7fa 100%);
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Title = styled.h2`
  text-align: center;
  font-size: 2.5rem;
  color: #008080;
  margin-bottom: 3rem;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

const FeatureCard = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
`;

const FeatureTitle = styled.h3`
  font-size: 1.5rem;
  color: #008080;
  margin-bottom: 1rem;
`;

const FeatureDescription = styled.p`
  font-size: 1rem;
  color: #333;
  line-height: 1.6;
`;

const Features = () => {
  const features = [
    {
      id: 1,
      title: "Verified Local Pods",
      description: "Neighborhood-based, AI-verified micro-communities for safe local interactions."
    },
    {
      id: 2,
      title: "Mutual Connections",
      description: "Connect through trusted friends-of-friends for enhanced safety and reliability."
    },
    {
      id: 3,
      title: "Skills Profile",
      description: "Showcase your expertise or the help you need with detailed skill profiles."
    },
    {
      id: 4,
      title: "Vouching History",
      description: "Transparent, blockchain-like trust record showing endorsements from community members."
    },
    {
      id: 5,
      title: "Kindness Credits",
      description: "Gamified reputation score rewarding helpful actions and community engagement."
    },
    {
      id: 6,
      title: "Smart Matching AI",
      description: "Intelligently connects requests and offers based on skills, proximity, and trust levels."
    }
  ];

  return (
    <Section>
      <Container>
        <Title>Why It Works</Title>
        <FeaturesGrid>
          {features.map(feature => (
            <FeatureCard key={feature.id}>
              <FeatureTitle>{feature.title}</FeatureTitle>
              <FeatureDescription>{feature.description}</FeatureDescription>
            </FeatureCard>
          ))}
        </FeaturesGrid>
      </Container>
    </Section>
  );
};

export default Features;