import AdvantageSection from "@/components/sections/HomePage/AdvantageSection/AdvantageSection";
import BannerSection from "@/components/sections/HomePage/Banner/BannerSection";
import CtaSection from "@/components/sections/HomePage/CtaSection/CtaSection";
import CustomerSection from "@/components/sections/HomePage/CustomerSection/CustomerSection";
import FeaturesSection from "@/components/sections/HomePage/FeaturesSection/FeaturesSection";
import ResultSection from "@/components/sections/HomePage/ResultSection/ResultSection";
import TestimonialSection from "@/components/sections/HomePage/TestimonialSection/TestimonialSection";
import AiSection from "../sections/HomePage/AiSection/AiSection";
import { homePageData } from "@/data/homeData";


export function HomePage() {

  // Fetch all section data
  const homeHeroData = homePageData.hero;
  const homeGraphdata = homePageData.graphData;
  const teachSmarterData = homePageData.teachSmarter;
  const customerData = homePageData.customers;
  const featuresData = homePageData.features;
  const resultsData = homePageData.results;
  const testimonialsData = { items: homePageData.testimonials };
  const ctaData = homePageData.cta;

  return (
    <div className="font-manrope relative [&>*:not(:first-child)]:lg:mt-[80px]  [&>*:last-child]:lg:mb-[80px] [&>*:not(:first-child)]:md:mt-[50px] [&>*:last-child]:md:mb-[50px] [&>*:not(:first-child)]:mt-[30px]  [&>*:last-child]:mb-[30px]">

      {/* BANNER SECTION */}
      <BannerSection graphData={homeGraphdata} data={homeHeroData} />

      {/* FEATURES SECTION */}
      <FeaturesSection data={teachSmarterData} />

      {/* CUSOMTER SECTION */}
      <CustomerSection data={customerData} />

      {/* SCROLL SECTION */}
      <AdvantageSection data={featuresData} />

      {/* AI SECITON */}
      <AiSection />

      {/* RESULT SECTION */}
      <ResultSection data={resultsData} />

      {/* TESTIMONIAL SECTION */}
      <TestimonialSection data={testimonialsData} />

      {/* CTA SECTION */}
      <CtaSection data={ctaData} />

    </div>
  );
}
