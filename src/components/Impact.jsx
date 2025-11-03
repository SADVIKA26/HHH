import React from 'react';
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

const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 4rem;
`;

const StatCard = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
`;

const StatNumber = styled.div`
  font-size: 3rem;
  font-weight: 700;
  color: #008080;
  margin-bottom: 1rem;
`;

const StatLabel = styled.div`
  font-size: 1.2rem;
  color: #333;
`;

const MissionContainer = styled.div`
  background: white;
  border-radius: 20px;
  padding: 3rem;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
`;

const MissionTitle = styled.h3`
  text-align: center;
  font-size: 2rem;
  color: #008080;
  margin-bottom: 2rem;
`;

const MissionPoints = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

const MissionPoint = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

const PointIcon = styled.div`
  width: 70px;
  height: 70px;
  background-color: #008080;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 2rem;
  margin-bottom: 1.5rem;
`;

const PointTitle = styled.h4`
  font-size: 1.5rem;
  color: #008080;
  margin-bottom: 1rem;
`;

const PointDescription = styled.p`
  font-size: 1rem;
  color: #333;
  line-height: 1.6;
`;

const Impact = () => {
  const stats = [
    { id: 1, number: "15K+", label: "Active Users" },
    { id: 2, number: "500+", label: "Local Pods" },
    { id: 3, number: "50K+", label: "Connections Made" },
    { id: 4, number: "100K+", label: "Kindness Credits Earned" }
  ];

  const missionPoints = [
    {
      id: 1,
      title: "Social Good",
      description: "Building stronger communities through technology that empowers human connection and mutual aid."
    },
    {
      id: 2,
      title: "Local Empowerment",
      description: "Strengthening neighborhoods by enabling residents to help each other and develop local networks."
    },
    {
      id: 3,
      title: "Scalable Trust",
      description: "Creating a replicable model for trust-building that can scale to cities and countries worldwide."
    }
  ];

  return (
    <Section>
      <Container>
        <Title>Our Impact & Vision</Title>
        <StatsContainer>
          {stats.map(stat => (
            <StatCard key={stat.id}>
              <StatNumber>{stat.number}</StatNumber>
              <StatLabel>{stat.label}</StatLabel>
            </StatCard>
          ))}
        </StatsContainer>
        <MissionContainer>
          <MissionTitle>Our Mission</MissionTitle>
          <MissionPoints>
            {missionPoints.map(point => (
              <MissionPoint key={point.id}>
                <PointIcon>{point.id}</PointIcon>
                <PointTitle>{point.title}</PointTitle>
                <PointDescription>{point.description}</PointDescription>
              </MissionPoint>
            ))}
          </MissionPoints>
        </MissionContainer>
      </Container>
    </Section>
  );
};

export default Impact;