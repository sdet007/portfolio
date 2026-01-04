import React, { useState } from 'react'
import Background from './components/Background'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Footer from './components/Footer'

function App() {
    return (
        <>
            <Background />
            <main className="container">
                <Hero />
                <Skills />
                <Experience />
                <Footer />
            </main>
        </>
    )
}

export default App
