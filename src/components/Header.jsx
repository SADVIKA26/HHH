import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
import styled from 'styled-components';

const HeaderContainer = styled.header`
  background: white;
  border-bottom: 1px solid #e6eef0;
  padding: 1rem 0;
  position: sticky;
  top: 0;
  z-index: 1000;
`;

const Nav = styled.nav`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const NavSection = styled.div`
  display: flex;
  align-items: center;
  &.center {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
  }
  &.right {
    margin-left: auto;
  }
`;

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: 600;
  color: #006d6d;
  cursor: pointer;
`;

const JoinButton = styled.button`
  background: #008080;
  color: white;
  border: none;
  padding: 0.5rem 1.5rem;
  border-radius: 25px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
  
  &:hover {
    background: #006666;
  }
`;

const MenuLink = styled.a`
  color: #4a5568;
  text-decoration: none;
  margin: 0 1rem;
  font-weight: 500;
  transition: color 0.2s;
  cursor: pointer;
  font-size: 0.95rem;

  &:hover {
    color: #006d6d;
  }
`;

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logoutUser } = useAppContext();

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  // Don't show header on auth pages
  if (location.pathname === '/signup' || location.pathname === '/profile-setup') {
    return null;
  }

  return (
    <HeaderContainer>
      <Nav>
        <NavSection>
          <Logo onClick={() => navigate('/')}>HelpHive</Logo>
        </NavSection>
        
        <NavSection className="center">
          <MenuLink as="span" onClick={() => navigate('/')}>Home</MenuLink>
          <MenuLink as="span" onClick={() => navigate('/features')}>Features</MenuLink>
          <MenuLink as="span" onClick={() => navigate('/pods')}>Pods</MenuLink>
          <MenuLink as="span" onClick={() => navigate('/chatbot')}>AI Chatbot</MenuLink>
          <MenuLink as="span" onClick={() => navigate('/about')}>About Us</MenuLink>
        </NavSection>

        <NavSection className="right">
          {user ? (
            <>
              <MenuLink as="span" onClick={() => navigate('/dashboard')}>Dashboard</MenuLink>
              <JoinButton onClick={handleLogout}>Logout</JoinButton>
            </>
          ) : (
            <JoinButton onClick={() => navigate('/signup')}>Join Now</JoinButton>
          )}
        </NavSection>
      </Nav>
    </HeaderContainer>
  );
};

export default Header;