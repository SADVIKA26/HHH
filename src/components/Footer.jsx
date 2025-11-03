import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const FooterSection = styled.footer`
  background-color: #004d4d;
  color: white;
  padding: 3rem 2rem 2rem;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const FooterContent = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
`;

const FooterColumn = styled.div``;

const ColumnTitle = styled.h4`
  font-size: 1.2rem;
  margin-bottom: 1.5rem;
  color: #e0f7fa;
`;

const FooterLink = styled(Link)`
  display: block;
  color: #b2ebf2;
  text-decoration: none;
  margin-bottom: 0.8rem;
  transition: color 0.3s ease;
  
  &:hover {
    color: white;
  }
`;

const ExternalLink = styled.a`
  display: block;
  color: #b2ebf2;
  text-decoration: none;
  margin-bottom: 0.8rem;
  transition: color 0.3s ease;
  
  &:hover {
    color: white;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
`;

const SocialIcon = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.1);
  color: white;
  text-decoration: none;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: rgba(255, 255, 255, 0.2);
  }
`;

const Copyright = styled.div`
  text-align: center;
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  color: #b2ebf2;
  font-size: 0.9rem;
`;

const Footer = () => {
  return (
    <FooterSection>
      <Container>
        <FooterContent>
          <FooterColumn>
            <ColumnTitle>HelpHive</ColumnTitle>
            <ExternalLink href="#">About Us</ExternalLink>
            <ExternalLink href="#">Our Mission</ExternalLink>
            <ExternalLink href="#">Careers</ExternalLink>
            <ExternalLink href="#">Press</ExternalLink>
          </FooterColumn>
          
          <FooterColumn>
            <ColumnTitle>Resources</ColumnTitle>
            <ExternalLink href="#">Blog</ExternalLink>
            <ExternalLink href="#">Community Guidelines</ExternalLink>
            <ExternalLink href="#">Safety Tips</ExternalLink>
            <ExternalLink href="#">Help Center</ExternalLink>
          </FooterColumn>
          
          <FooterColumn>
            <ColumnTitle>Legal</ColumnTitle>
            <ExternalLink href="#">Privacy Policy</ExternalLink>
            <ExternalLink href="#">Terms of Service</ExternalLink>
            <ExternalLink href="#">Cookie Policy</ExternalLink>
            <ExternalLink href="#">Trust & Safety</ExternalLink>
          </FooterColumn>
          
          <FooterColumn>
            <ColumnTitle>Contact</ColumnTitle>
            <ExternalLink href="#">support@helphive.com</ExternalLink>
            <ExternalLink href="#">partnerships@helphive.com</ExternalLink>
            <ExternalLink href="#">press@helphive.com</ExternalLink>
            <SocialLinks>
              <SocialIcon href="#" aria-label="Twitter">T</SocialIcon>
              <SocialIcon href="#" aria-label="Facebook">f</SocialIcon>
              <SocialIcon href="#" aria-label="Instagram">I</SocialIcon>
              <SocialIcon href="#" aria-label="LinkedIn">L</SocialIcon>
            </SocialLinks>
          </FooterColumn>
        </FooterContent>
        
        <Copyright>
          © {new Date().getFullYear()} HelpHive - Community Help Exchange. All rights reserved.
        </Copyright>
      </Container>
    </FooterSection>
  );
};

export default Footer;