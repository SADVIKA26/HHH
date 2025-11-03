import React, { useState } from 'react';
import styled from 'styled-components';

const Section = styled.section`
  padding: 5rem 2rem;
  background-color: #fff;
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

const StepsContainer = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 2rem;
`;

const StepCard = styled.div`
  flex: 1;
  text-align: center;
  padding: 2rem;
  border-radius: 20px;
  background: linear-gradient(135deg, #e0f7fa 0%, #f5fffa 100%);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
`;

const StepTitle = styled.h3`
  font-size: 1.5rem;
  color: #008080;
  margin-bottom: 1rem;
`;

const StepDescription = styled.p`
  font-size: 1rem;
  color: #333;
  line-height: 1.6;
`;

const HowItWorks = () => {
  const steps = [
    {
      id: 1,
      title: "Post Your Needs",
      description: "Share what you need help with or what skills you can offer to your community."
    },
    {
      id: 2,
      title: "AI Finds Matches",
      description: "Our smart matching AI connects you with trusted local people who can help."
    },
    {
      id: 3,
      title: "Build Reputation",
      description: "Earn kindness credits and grow your reputation in the community."
    }
  ];

  return (
    <Section>
      <Container>
        <Title>How It Works</Title>
        <StepsContainer>
          {steps.map(step => (
            <StepCard key={step.id}>
              <StepTitle>{step.title}</StepTitle>
              <StepDescription>{step.description}</StepDescription>
            </StepCard>
          ))}
        </StepsContainer>
      </Container>
    </Section>
  );
};

export default HowItWorks;