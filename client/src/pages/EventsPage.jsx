import React from "react";
import { Header } from "../components/shared/Header";
import UpcomingEvents from "../components/UpcomingEvents";
import CTASection from "../components/CTASection";

const EventsPage = () => {
  return (
    <>
      <Header
        title="Our Events"
        subtitle="Join us in making a difference"
        overlayOpacity="bg-opacity-50"
        textColor="text-white"
        accentColor="bg-green-500"
        height="h-64"
      />
      <UpcomingEvents />
      <CTASection
        title="Support Our  Programs"
        description="Help us make a difference in the lives of those in need."
        buttonText="Support a cause"
        onButtonClick={() => navigate("/programs")}
        bgColor="bg-indigo-600"
        buttonBgColor="bg-white"
        buttonTextColor="text-purple-600"
      />
    </>
  );
};

export default EventsPage;
