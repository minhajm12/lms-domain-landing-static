import React from 'react'
import FeaturesBanner from '../sections/FeaturesPage/FeaturesBanner'
import FeaturesDetails from '../sections/FeaturesPage/FeaturesDetails'
import FeaturesMultipleContent from '../sections/FeaturesPage/FeaturesMultipleContent'
import SeamlessIntegrationSection from '../sections/FeaturesPage/SeamlessIntegrationSection'
import IntegrationMobileSection from '../sections/FeaturesPage/IntegrationMobileSection'
import { featuresPageData } from '@/data/featuresData'

function FeaturesPage() {

    // Fetch all section data
    const featuresHeroData = featuresPageData.hero;
    const featuresContentData = featuresPageData.multipleContent;

    return (
        <div className="font-manrope [&>*:not(:first-child)]:lg:mt-[80px]  [&>*:last-child]:lg:mb-[80px] [&>*:not(:first-child)]:md:mt-[50px] [&>*:last-child]:md:mb-[50px] [&>*:not(:first-child)]:mt-[30px]  [&>*:last-child]:mb-[30px]">
            <FeaturesBanner data={featuresHeroData} />
            <FeaturesDetails />
            <FeaturesMultipleContent data={featuresContentData} />
            <SeamlessIntegrationSection />
        </div>
    )
}

export default FeaturesPage