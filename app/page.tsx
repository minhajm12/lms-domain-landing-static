import { HomePage } from "@/components/modules/HomePage";
import { homePageData } from "@/data/homeData";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {

  const data = homePageData.seo;
  const { metatitle, metadescription, metakeyword, othermetatags } = data;

  return {
    title: metatitle || "LMS Domain",
    description: metadescription || "LMS Domain Learning Management",
    keywords: metakeyword || ["MCDC Corporate"],
    ...(othermetatags && typeof othermetatags === 'object' ? { other: othermetatags } : {})
  };
}


export default function Home() {
  return (
    <HomePage />
  );
}
