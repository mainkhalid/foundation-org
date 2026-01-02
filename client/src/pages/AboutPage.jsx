import React from "react";
import { Header } from "../components/shared/Header";
import CTASection from "../components/CTASection";
import { Users, Heart, Target, Award } from "lucide-react";

const AboutPage = () => {
  const stats = [
    { label: "Years Active", value: "10+" },
    { label: "Events Organized", value: "150+" },
    { label: "Volunteers", value: "500+" },
    { label: "Communities Served", value: "25+" },
  ];

  const values = [
    {
      icon: <Heart className="w-8 h-8 text-green-500" />,
      title: "Compassion",
      description:
        "We believe in showing kindness and empathy to all communities we serve.",
    },
    {
      icon: <Users className="w-8 h-8 text-green-500" />,
      title: "Community",
      description:
        "Together we create lasting impact through collaboration and shared purpose.",
    },
    {
      icon: <Target className="w-8 h-8 text-green-500" />,
      title: "Impact",
      description:
        "Every action we take is focused on creating meaningful, sustainable change.",
    },
    {
      icon: <Award className="w-8 h-8 text-green-500" />,
      title: "Excellence",
      description:
        "We strive for the highest standards in everything we do for our community.",
    },
  ];

  return (
    <>
      <Header
        title="About Us"
        subtitle="Making a difference, one step at a time"
        overlayOpacity="bg-opacity-50"
        textColor="text-white"
        accentColor="bg-orange-500"
        height="h-96"
      />

      {/* Mission Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Our Mission
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            We are committed to creating positive and lasting change by
            empowering young people to reach their full potential. Through
            meaningful action, active volunteer engagement, and sustainable
            community programs, we provide youth with opportunities to grow,
            lead, and make a difference. Our work focuses on addressing critical
            needs, nurturing talents, and building confidence while fostering
            strong, supportive relationships. By investing in young people
            today, we help strengthen communities and inspire a generation of
            responsible, compassionate leaders.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-red-500 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 text-center">
            Our Story
          </h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              Founded over a decade ago, our organization began with a simple
              but powerful belief: that every young person has the ability to
              make a difference. What started as a small group of passionate
              volunteers has grown into a vibrant community of youth-driven
              changemakers committed to serving and uplifting those in need.
            </p>
            <p>
              Over the years, we have organized hundreds of initiatives,
              mobilized thousands of young volunteers, and positively impacted
              countless lives. From food drives and educational programs to
              environmental initiatives and community-building events, our work
              is rooted in action, purpose, and service.
            </p>
            <p>
              Today, we continue to grow and expand our reach while remaining
              true to the values that inspired our founding—compassion,
              collaboration, and a strong belief in the power of youth.
              Together, we are building stronger communities and shaping a
              brighter, more hopeful future.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 text-center">
            Our Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Be Part of Our Story"
        description="From humble beginnings to a growing youth-led movement, our impact is powered by people like you."
        buttonText="Join Our Community"
        onButtonClick={() => navigate("/volunteer")}
        bgColor="bg-indigo-600"
        buttonBgColor="bg-white"
        buttonTextColor="text-indigo-600"
      />
    </>
  );
};

export default AboutPage;
