import React from 'react';
import AboutSection from './components/aboutSection';
import AdsSection from './components/adsSection';
import CTASection from './components/ctaSection';
import FaqSection from './components/faqSection';
import FooterSection from './components/footerSection';
import LearningSection from './components/learningSection';
import NoteSection from './components/noteSection';
import QuoteSection from './components/quoteSection';
import TopSection from './components/topSection';

const Home = () => {
    return <main className='relative'>
         {/* <AdsSection /> */}
        <TopSection />
       
        <AboutSection />
        <LearningSection />
        <QuoteSection />
        <NoteSection />
        <CTASection />
        <FaqSection />
        <FooterSection />
    </main>;
};

export default Home;
