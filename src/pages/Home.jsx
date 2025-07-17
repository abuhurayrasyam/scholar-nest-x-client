import React from 'react';
import Banner from '../components/Home/Banner';
import TopScholarships from '../components/Home/TopScholarships';
import HowItWorks from '../components/Home/HowItWorks';
import SuccessStories from '../components/Home/SuccessStories';
import useDocumentTitle from '../hooks/useDocumentTitle';

const Home = () => {
    useDocumentTitle("ScholarNestX | Home");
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
            <section>
                <SuccessStories></SuccessStories>
            </section>
        </div>
    );
};

export default Home;