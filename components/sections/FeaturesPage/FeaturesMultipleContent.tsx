import MainTitle from '@/components/layout/common/MainTitle'
import React from 'react'
import MultipleContentSlider from './MultipleContentSlider'
import { featuresPageData } from '@/data/featuresData'

function FeaturesMultipleContent({ data }: any) {

    // Fetch all section data
    const featuresContentData = featuresPageData.multipleContent;

    return (
        <div className='main-padding bg-[#F3F2FA] py-[80px]'>
            <div className="flex flex-col gap-2 items-center">
                <MainTitle title={data?.title || 'Multiple Content Types'} h2ClassName={'text-center'} divClassName={''} />
                <p className='text-center lg:w-[40%] md:w-[60%] w-[100%]'>{data?.subTitle}</p>
            </div>
            <MultipleContentSlider sliderData={featuresContentData} />
        </div>
    )
}

export default FeaturesMultipleContent