import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import References from './components/References';
import FAQ from './components/FAQ';
import Banner from './components/Banner';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="font-sans antialiased text-slate-800 bg-gray-50 min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <About />
        <Services />
        <Banner />
        <References />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;