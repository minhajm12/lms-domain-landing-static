import PriceSection from "@/components/sections/PricingPage/PriceSection";
import PricingBanner from "@/components/sections/PricingPage/PricingBanner";
import React from "react";
import CtaSection from "../sections/HomePage/CtaSection/CtaSection";
import PriceFAQ from "../sections/PricingPage/PriceFAQ";
import { pricingPageData } from "@/data/pricingData";

function PricingPage() {

    // Fetch all section data
    const pricingHeroData = pricingPageData.hero;
    const pricingFaqData = pricingPageData.faq;
    const pricingCtaData = pricingPageData.hero; // Placeholder

    return (
        <div className="font-manrope [&>*:not(:first-child)]:lg:mt-[80px]  [&>*:last-child]:lg:mb-[80px] [&>*:not(:first-child)]:md:mt-[50px] [&>*:last-child]:md:mb-[50px] [&>*:not(:first-child)]:mt-[30px]  [&>*:last-child]:mb-[30px]">
            <PriceSection data={pricingHeroData} />
            <PriceFAQ data={pricingFaqData} />
            <CtaSection data={pricingCtaData} />
        </div>
    );
}

export default PricingPage;
