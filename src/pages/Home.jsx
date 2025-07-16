import React from 'react';
import Banner from '../components/Home/Banner';
import TopScholarships from '../components/Home/TopScholarships';
import HowItWorks from '../components/Home/HowItWorks';

const Home = () => {
    return (
        <div>
            <section>
                <Banner></Banner>
            </section>
            <section>
                <TopScholarships></TopScholarships>
            </section>
            <section>
                <HowItWorks></HowItWorks>
            </section>
        </div>
    );
};

export default Home;