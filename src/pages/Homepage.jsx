import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Education from '../components/Education';

const Homepage = () => {
    return (
        <>
           <Navbar></Navbar> 
           <Hero></Hero>
           <About></About>
           <Skills></Skills>
           <Education></Education>
        </>
    );
};

export default Homepage;