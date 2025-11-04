import React from 'react'
import About from './About'
import WhatsAppReviews from '../components/whatsRev'
import StatsSection from '../components/numberofus'
import './about.css'
import { Container } from 'react-bootstrap'

export default function AboutUs() {
  return (
    <div>
     <div style={{margin:'80px 0px'}}><About/></div> 
     <Container className="content">
      <h2>Software Engineer Future Academy</h2>
      <p>
        Software Engineer Future Academy offers comprehensive MERN Stack development courses designed to prepare students for dynamic careers in full-stack web development. The program covers essential technologies like MongoDB, Express.js, React.js, and Node.js, providing hands-on training to build modern, scalable web applications. With a focus on real-world projects and industry-relevant skills, SEF Academy ensures graduates are job-ready for the ever-evolving tech landscape.
      </p>
     </Container>
      <WhatsAppReviews/>
      <StatsSection/>
    </div>
  )
}
