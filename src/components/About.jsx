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

const Content = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 3rem;
  align-items: center;
`;

const TextContent = styled.div``;

const SubTitle = styled.h3`
  font-size: 1.8rem;
  color: #008080;
  margin-bottom: 1.5rem;
`;

const Paragraph = styled.p`
  font-size: 1.1rem;
  color: #333;
  line-height: 1.8;
  margin-bottom: 1.5rem;
`;

const EthicsBox = styled.div`
  background: linear-gradient(135deg, #e0f7fa 0%, #f5fffa 100%);
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
`;

const EthicsTitle = styled.h4`
  font-size: 1.5rem;
  color: #008080;
  margin-bottom: 1rem;
`;

const TeamContainer = styled.div`
  margin-top: 4rem;
`;

const TeamTitle = styled.h3`
  text-align: center;
  font-size: 2rem;
  color: #008080;
  margin-bottom: 2rem;
`;

const TeamGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`;

const TeamMember = styled.div`
  text-align: center;
`;

const MemberAvatar = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background-color: #008080;
  margin: 0 auto 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 3rem;
  font-weight: bold;
`;

const MemberName = styled.h4`
  font-size: 1.3rem;
  color: #008080;
  margin-bottom: 0.5rem;
`;

const MemberRole = styled.p`
  font-size: 1rem;
  color: #666;
  margin-bottom: 1rem;
`;

const MemberBio = styled.p`
  font-size: 0.9rem;
  color: #333;
  line-height: 1.6;
`;

const About = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Alex Morgan",
      role: "Founder & CEO",
      bio: "Former community organizer with a passion for rebuilding social trust through technology."
    },
    {
      id: 2,
      name: "Sam Chen",
      role: "CTO",
      bio: "AI expert focused on ethical algorithms and community-driven technology solutions."
    },
    {
      id: 3,
      name: "Priya Kapoor",
      role: "Community Director",
      bio: "Sociologist specializing in digital communities and peer-to-peer networks."
    },
    {
      id: 4,
      name: "Jordan Smith",
      role: "AI Ethics Officer",
      bio: "Philosopher ensuring our technology promotes genuine human connection and fairness."
    }
  ];

  return (
    <Section>
      <Container>
        <Title>About & Team</Title>
        <Content>
          <TextContent>
            <SubTitle>Our Story</SubTitle>
            <Paragraph>
              HelpHive was born from a simple observation: despite living in the most connected age in human history, 
              we've never felt more isolated. Our founders experienced firsthand how difficult it was to find reliable 
              help in their own neighborhoods, and how transactional our digital interactions had become.
            </Paragraph>
            <Paragraph>
              We envisioned a platform that would bring back the warmth of community while leveraging the power of 
              AI to ensure safety and efficiency. HelpHive isn't just another marketplace - it's a trust network 
              designed to rebuild the fabric of local communities one connection at a time.
            </Paragraph>
          </TextContent>
          <EthicsBox>
            <EthicsTitle>AI Ethics Commitment</EthicsTitle>
            <Paragraph>
              Our AI systems are designed with transparency, fairness, and human dignity at their core. 
              We never sell personal data, and our algorithms prioritize community wellbeing over profit maximization.
            </Paragraph>
            <Paragraph>
              Every recommendation is explainable, every decision auditable. We believe AI should empower 
              human connection, not replace it.
            </Paragraph>
          </EthicsBox>
        </Content>
        <TeamContainer>
          <TeamTitle>Meet Our Team</TeamTitle>
          <TeamGrid>
            {teamMembers.map(member => (
              <TeamMember key={member.id}>
                <MemberAvatar>{member.name.charAt(0)}</MemberAvatar>
                <MemberName>{member.name}</MemberName>
                <MemberRole>{member.role}</MemberRole>
                <MemberBio>{member.bio}</MemberBio>
              </TeamMember>
            ))}
          </TeamGrid>
        </TeamContainer>
      </Container>
    </Section>
  );
};

export default About;