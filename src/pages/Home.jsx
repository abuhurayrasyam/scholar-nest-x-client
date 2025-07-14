import React from 'react';
import Banner from '../components/Home/Banner';
import TopScholarships from '../components/Home/TopScholarships';

const Home = () => {
    return (
        <div>
            <section>
                <Banner></Banner>
            </section>
            <section>
                <TopScholarships></TopScholarships>
            </section>
        </div>
    );
};

export default Home;