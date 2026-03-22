import PricingPage from "@/components/modules/PricingPage";
import { pricingPageData } from "@/data/pricingData";
import { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {

  const data = pricingPageData.seo;
  const { metatitle, metadescription, metakeyword, othermetatags } = data;

  return {
    title: metatitle || "Pricing",
    description: metadescription || "LMS Domain Learning Management",
    keywords: metakeyword || ["MCDC Corporate"],
    ...(othermetatags && typeof othermetatags === 'object' ? { other: othermetatags } : {})
  };
}


function page() {
  return (
    <PricingPage />
  );
}

export default page;
