import React, { useEffect, useState } from 'react';
import Navbar from '../../components/LandingPage/Navbar';
import HeroSection from '../../components/LandingPage/HeroSection';
import AboutUs from '../../components/LandingPage/AboutUs';
import Layanan from '../../components/LandingPage/Layanan';
import OurServices from '../../components/LandingPage/OurServices';
import StudentsReview from '../../components/LandingPage/StudentsReview';
import Footer from '../../components/LandingPage/Footer';

const LandingPage: React.FC = () => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 500);
        return () => clearTimeout(timer);
    }, []);

    return(
        <div className="min-h-screen bg-cream-bg overflow-x-hidden pt-28 md:pt-32">
            <Navbar loading={loading} />
            <div id="home"><HeroSection loading={loading} /></div>
            <div id="about"><AboutUs loading={loading} /></div>
            <div id="service"><Layanan loading={loading} /><OurServices loading={loading} /></div>
            <div><StudentsReview loading={loading} /></div>
            <div id="contact"><Footer loading={loading} /></div>
        </div>
    )
}

export default LandingPage;
