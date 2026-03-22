import MainTitle from '@/components/layout/common/MainTitle'
import React from 'react'
import AdvantageScrollMain from './AdvantageScrollMain'
import { homePageData } from '@/data/homeData'

function AdvantageSection({ data }: any) {

    const featuresData = homePageData.features.items;

    return (
        <div className='main-padding'>
            <div className="flex justify-center w-full">
                <MainTitle title={data?.title || 'A Complete Package Ready to Deploy'} h2ClassName={'text-center w-[80%]'} divClassName={'flex justify-center'} />
            </div>
            <div className="advantage-scroll-main">
                <AdvantageScrollMain data={featuresData} />
            </div>
        </div>
    )
}

export default AdvantageSection