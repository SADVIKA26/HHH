import React, { useState } from 'react';
import styled from 'styled-components';

const Section = styled.section`
  padding: 5rem 2rem;
  background-color: #fff;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Title = styled.h2`
  text-align: center;
  font-size: 2.5rem;
  color: #008080;
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  text-align: center;
  font-size: 1.2rem;
  color: #333;
  margin-bottom: 3rem;
  max-width: 700px;
`;

const ChatbotContainer = styled.div`
  width: 100%;
  max-width: 800px;
  height: 500px;
  background: linear-gradient(135deg, #e0f7fa 0%, #f5fffa 100%);
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const ChatHeader = styled.div`
  background-color: #008080;
  color: white;
  padding: 1.5rem;
  display: flex;
  align-items: center;
`;

const ChatTitle = styled.h3`
  margin: 0;
  font-size: 1.2rem;
`;

const ChatMessages = styled.div`
  flex: 1;
  padding: 1.5rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Message = styled.div`
  max-width: 80%;
  padding: 1rem;
  border-radius: 15px;
  line-height: 1.5;
`;

const BotMessage = styled(Message)`
  background-color: white;
  align-self: flex-start;
  border-bottom-left-radius: 5px;
`;

const UserMessage = styled(Message)`
  background-color: #008080;
  color: white;
  align-self: flex-end;
  border-bottom-right-radius: 5px;
`;

const ChatInputContainer = styled.div`
  display: flex;
  padding: 1rem;
  background-color: white;
  border-top: 1px solid #eee;
`;

const ChatInput = styled.input`
  flex: 1;
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 30px;
  font-size: 1rem;
  outline: none;
`;

const SendButton = styled.button`
  background-color: #008080;
  color: white;
  border: none;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  margin-left: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
`;

const ChatbotDemo = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi there! I'm your HelpHive assistant. How can I help you today?", isBot: true },
    { id: 2, text: "You can ask me about joining a local pod, finding help, or how kindness credits work.", isBot: true }
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleSend = () => {
    if (inputValue.trim() === '') return;
    
    // Add user message
    const newUserMessage = {
      id: messages.length + 1,
      text: inputValue,
      isBot: false
    };
    
    setMessages(prev => [...prev, newUserMessage]);
    setInputValue('');
    
    // Simulate bot response after a delay
    setTimeout(() => {
      const botResponses = [
        "That's a great question! Our AI matches you with trusted local helpers based on skills and proximity.",
        "To join a local pod, simply sign up and verify your location. Our AI will find the best community for you!",
        "Kindness Credits are earned when you help others. They build your reputation and unlock special community features.",
        "Safety is our priority. All members go through verification, and our trust system ensures reliable connections.",
        "Would you like me to help you find a specific type of help or connect you with local helpers?"
      ];
      
      const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
      
      const newBotMessage = {
        id: messages.length + 2,
        text: randomResponse,
        isBot: true
      };
      
      setMessages(prev => [...prev, newBotMessage]);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <Section>
      <Container>
        <Title>AI Chatbot Demo</Title>
        <Subtitle>Try chatting with our AI assistant to see how it guides you through onboarding, finding help, and building trust.</Subtitle>
        <ChatbotContainer>
          <ChatHeader>
            <ChatTitle>HelpHive Assistant</ChatTitle>
          </ChatHeader>
          <ChatMessages>
            {messages.map(message => (
              message.isBot ? (
                <BotMessage key={message.id}>{message.text}</BotMessage>
              ) : (
                <UserMessage key={message.id}>{message.text}</UserMessage>
              )
            ))}
          </ChatMessages>
          <ChatInputContainer>
            <ChatInput
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything about HelpHive..."
            />
            <SendButton onClick={handleSend}>➤</SendButton>
          </ChatInputContainer>
        </ChatbotContainer>
      </Container>
    </Section>
  );
};

export default ChatbotDemo;