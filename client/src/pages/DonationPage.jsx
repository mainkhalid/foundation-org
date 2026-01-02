import React from "react";
import { DonationForm } from "../components/DonationForm";
import CTASection from "../components/CTASection";
import { Header } from "../components/shared/Header";

const DonationPage = () => {
  return (
    <div>
      <Header
        title="Support Our Cause"
        subtitle="Help us make a difference in the lives of those in need."
        overlayOpacity="bg-opacity-50"
        textColor="text-white"
        accentColor="bg-orange-500"
        height="h-64"
      />
      <DonationForm />
      <CTASection
        title="Your Support Changes Lives"
        description="Every contribution helps fund programs that empower youth and uplift communities."
        buttonText="Donate Now"
        onButtonClick={() => navigate("/donate")}
        bgColor="bg-orange-600"
        buttonBgColor="bg-white"
        buttonTextColor="text-blue-600"
      />
    </div>
  );
};

export default DonationPage;
