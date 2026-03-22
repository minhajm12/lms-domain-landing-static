export const pricingPageData = {
  seo: {
    metatitle: "Pricing | LMS Domain",
    metadescription: "Explore our flexible pricing plans.",
    metakeyword: ["Pricing", "Plans", "LMS"],
    othermetatags: ""
  },
  hero: {
    title: "Pricing Plans",
    description: "Choose the exact plan that fits your organization's needs."
  },
  pricingItems: [
    {
      planName: "Basic",
      price: "$99/mo",
      features: ["Up to 100 users", "Basic Analytics", "Email Support"],
      buttonText: "Get Basic",
      isPopular: false
    },
    {
      planName: "Pro",
      price: "$199/mo",
      features: ["Up to 500 users", "Advanced Analytics", "24/7 Support", "Custom Branding"],
      buttonText: "Get Pro",
      isPopular: true
    },
    {
      planName: "Enterprise",
      price: "Custom",
      features: ["Unlimited users", "Dedicated Account Manager", "Custom Integrations"],
      buttonText: "Contact Sales",
      isPopular: false
    }
  ],
  faq: {
    title: "Frequently Asked Questions",
    items: [
      { question: "Can I cancel anytime?", answer: "Yes, you can cancel your subscription at any time." },
      { question: "Is there a free trial?", answer: "We offer a 14-day free trial on all plans." }
    ]
  }
};
