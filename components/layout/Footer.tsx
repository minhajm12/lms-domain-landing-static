import React from 'react'
import FooterSection from './common/FooterSection'
import { commonData } from '@/data/commonData'

function Footer() {

  // Fetch all section data
  const addressData = commonData.address;
  const contentData = commonData.footer;

  return (
    <div>
      <FooterSection contentData={contentData} addressData={addressData} />
    </div>
  )
}

export default Footer