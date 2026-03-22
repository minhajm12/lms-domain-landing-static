import FeaturesPage from "@/components/modules/FeaturesPage";
import { featuresPageData } from "@/data/featuresData";
import { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {

  const data = featuresPageData.seo;
  const { metatitle, metadescription, metakeyword, othermetatags } = data;

  return {
    title: metatitle || "LMS Domain",
    description: metadescription || "LMS Domain Learning Management",
    keywords: metakeyword || ["MCDC Corporate"],
    ...(othermetatags && typeof othermetatags === 'object' ? { other: othermetatags } : {})
  };
}

function page() {
    return (
        <FeaturesPage />
    );
}

export default page;
