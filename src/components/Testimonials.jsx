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

const TestimonialsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

const TestimonialCard = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
`;

const Quote = styled.p`
  font-size: 1.1rem;
  color: #333;
  line-height: 1.6;
  margin-bottom: 1.5rem;
  font-style: italic;
`;

const Author = styled.div`
  display: flex;
  align-items: center;
`;

const Avatar = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: #008080;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  margin-right: 1rem;
`;

const AuthorInfo = styled.div``;

const AuthorName = styled.h4`
  margin: 0 0 0.2rem 0;
  color: #008080;
`;

const AuthorRole = styled.p`
  margin: 0;
  font-size: 0.9rem;
  color: #666;
`;

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      quote: "HelpHive connected me with a neighbor who helped me fix my computer when I was desperate. The verification system gave me peace of mind, and now we're great friends!",
      author: "Priya Sharma",
      role: "Software Engineer, Pune"
    },
    {
      id: 2,
      quote: "As a student, I was struggling with calculus. Through HelpHive, I found a retired professor who tutored me for free. The kindness credits system made it easy to give back by tutoring younger students.",
      author: "Rahul Mehta",
      role: "Engineering Student, Hyderabad"
    },
    {
      id: 3,
      quote: "Being a senior during the pandemic was isolating. HelpHive's Senior Care pod arranged grocery deliveries and daily check-ins. This platform truly rebuilds community trust.",
      author: "Mrs. Lakshmi Iyer",
      role: "Retired Teacher, Bangalore"
    }
  ];

  return (
    <Section>
      <Container>
        <Title>Real Stories</Title>
        <TestimonialsGrid>
          {testimonials.map(testimonial => (
            <TestimonialCard key={testimonial.id}>
              <Quote>{testimonial.quote}</Quote>
              <Author>
                <Avatar>{testimonial.author.charAt(0)}</Avatar>
                <AuthorInfo>
                  <AuthorName>{testimonial.author}</AuthorName>
                  <AuthorRole>{testimonial.role}</AuthorRole>
                </AuthorInfo>
              </Author>
            </TestimonialCard>
          ))}
        </TestimonialsGrid>
      </Container>
    </Section>
  );
};

export default Testimonials;