import React from 'react'
import AboutBanner from '../sections/AboutPage/AboutBanner'
import OurMissionSection from '../sections/AboutPage/OurMissionSection'
import CodeValueSlider from '../sections/AboutPage/CodeValueSlider'
import OurStorySection from '../sections/AboutPage/OurStorySection'
import AboutCTA from '../sections/AboutPage/AboutCTA'
import CoreValueSection from '../sections/AboutPage/CoreValueSection'
import { aboutPageData } from '@/data/aboutData'

function AboutPage() {

    // Fetch all section data
    const aboutHeroData = aboutPageData.hero;
    const aboutvalueData = aboutPageData.coreValues;
    const aboutStoryData = aboutPageData.hero; // Placeholder or use specialized story
    const aboutCTAData = aboutPageData.mission;

    return (
        <div className='font-manrope [&>*:not(:first-child)]:lg:mt-[80px]  [&>*:last-child]:lg:mb-[80px] [&>*:not(:first-child)]:md:mt-[50px] [&>*:last-child]:md:mb-[50px] [&>*:not(:first-child)]:mt-[30px]  [&>*:last-child]:mb-[30px]'>
            <AboutBanner data={aboutHeroData} />
            <OurMissionSection />
            <CoreValueSection data={aboutvalueData} />
            <OurStorySection data={aboutStoryData} />
            <AboutCTA data={aboutCTAData} />
        </div>
    )
}

export default AboutPage