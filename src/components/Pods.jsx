import React from 'react';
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

const MapContainer = styled.div`
  background: linear-gradient(135deg, #e0f7fa 0%, #f5fffa 100%);
  border-radius: 20px;
  height: 500px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
`;

const PodMarker = styled.div`
  position: absolute;
  width: 60px;
  height: 60px;
  background-color: #008080;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 5px 15px rgba(0, 128, 128, 0.3);
  transform: translate(-50%, -50%);
`;

const Pods = () => {
  const pods = [
    { id: 1, name: "Tech Helpers", location: "Pune", x: "30%", y: "40%" },
    { id: 2, name: "Student Support", location: "Hyderabad", x: "60%", y: "30%" },
    { id: 3, name: "Senior Care", location: "Bangalore", x: "45%", y: "60%" },
    { id: 4, name: "Parent Network", location: "Delhi", x: "70%", y: "50%" },
    { id: 5, name: "Skill Share", location: "Mumbai", x: "20%", y: "70%" }
  ];

  return (
    <Section id="pods-section">
      <Container>
        <Title>Pods Near You</Title>
        <MapContainer>
          {pods.map(pod => (
            <PodMarker
              key={pod.id}
              style={{ left: pod.x, top: pod.y }}
            >
              {pod.name.split(' ')[0]}
            </PodMarker>
          ))}
        </MapContainer>
      </Container>
    </Section>
  );
};

export default Pods;