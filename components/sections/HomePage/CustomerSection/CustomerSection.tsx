import MainTitle from '@/components/layout/common/MainTitle'
import React from 'react'
import CustomerSliderSection from './CustomerSliderSection'
import { homePageData } from '@/data/homeData'

function CustomerSection({ data }: any) {

    const CustomerItemsData = homePageData.customerItems;

    return (
        <div className='main-padding'>
            <MainTitle
                title={data?.title || 'Built for Trainers, Institutes & Businesses'} h2ClassName={'text-center lg:w-full md:w-[80%]'} divClassName={'flex w-full justify-center'} />
            <CustomerSliderSection data={CustomerItemsData} />
        </div>
    )
}

export default CustomerSection