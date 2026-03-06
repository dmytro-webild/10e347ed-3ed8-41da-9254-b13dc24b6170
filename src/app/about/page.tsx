"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import Link from "next/link";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import MediaAbout from "@/components/sections/about/MediaAbout";
import MetricCardThree from "@/components/sections/metrics/MetricCardThree";
import TestimonialCardSix from "@/components/sections/testimonial/TestimonialCardSix";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import { MapPin, Star, Clock, CheckCircle, Award } from "lucide-react";

const navItems = [
  { name: "Services", id: "services" },
  { name: "About", id: "about" },
  { name: "Reviews", id: "testimonials" },
  { name: "Service Areas", id: "service-areas" },
  { name: "Contact", id: "contact" },
];

export default function AboutPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="mediumSmall"
      sizing="mediumSizeLargeTitles"
      background="noise"
      cardStyle="gradient-mesh"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="layered"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          navItems={navItems}
          brandName="Sky Tree Services"
          button={{
            text: "Call Now",
            href: "tel:+1-615-568-9651",
          }}
        />
      </div>

      <div id="about-hero" data-section="about-hero">
        <MediaAbout
          title="About Sky Tree Services"
          description="Sky Tree Services is a proud, Latino-owned tree care company serving the Nashville, Tennessee area since our founding. We're committed to providing professional, safe, and reliable tree services with a focus on customer satisfaction and emergency response excellence."
          tag="Our Story"
          tagIcon={MapPin}
          tagAnimation="slide-up"
          buttons={[
            { text: "Get Free Estimate", href: "tel:+1-615-568-9651" },
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/soft-focus-log-sawing-german-wedding-tradition-prove-strength-teamwork-as-couple_181624-58771.jpg?_wi=7"
          imageAlt="Sky Tree Services team"
          useInvertedBackground={false}
        />
      </div>

      <div id="about-values" data-section="about-values">
        <MetricCardThree
          title="Our Core Values"
          description="These principles guide everything we do for our customers"
          metrics={[
            { id: "1", icon: Star, title: "Excellence", value: "4.9★ Rating" },
            { id: "2", icon: Clock, title: "Reliability", value: "24/7 Service" },
            { id: "3", icon: CheckCircle, title: "Safety", value: "First Always" },
            { id: "4", icon: Award, title: "Expertise", value: "Certified Crew" },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="about-testimonials" data-section="about-testimonials">
        <TestimonialCardSix
          title="Customer Trust & Satisfaction"
          description="See why Nashville homeowners depend on Sky Tree Services for their tree care needs"
          testimonials={[
            {
              id: "1",
              name: "Scott L.",
              handle: "Nashville Homeowner",
              testimonial: "Carlos and his team did an outstanding job after the Nashville ice storm. They removed damaged trees quickly and safely. Highly recommend!",
              imageSrc: "http://img.b2bpic.net/free-vector/flat-customer-service-week-horizontal-banner-template_23-2149603682.jpg?_wi=2",
              imageAlt: "Scott L.",
            },
            {
              id: "2",
              name: "Teresa Q.",
              handle: "Brentwood Resident",
              testimonial: "Fantastic job cutting two trees near our shed. The crew was professional and the cleanup was perfect. Great service!",
              imageSrc: "http://img.b2bpic.net/free-photo/charming-student-girl-good-mood-relaxing-home_343059-139.jpg?_wi=2",
              imageAlt: "Teresa Q.",
            },
            {
              id: "3",
              name: "Sarah G.",
              handle: "Madison Customer",
              testimonial: "Great service and excellent pricing. The work was done within 24 hours. They were courteous and efficient throughout.",
              imageSrc: "http://img.b2bpic.net/free-photo/happy-mature-businessman-showing-thumb-up_1262-3024.jpg?_wi=2",
              imageAlt: "Sarah G.",
            },
            {
              id: "4",
              name: "Michael R.",
              handle: "Antioch Resident",
              testimonial: "Emergency tree removal after the storm. Fast, professional, and safe. Would call them again without hesitation.",
              imageSrc: "http://img.b2bpic.net/free-psd/business-corporation-template-design_23-2151420932.jpg?_wi=2",
              imageAlt: "Michael R.",
            },
            {
              id: "5",
              name: "Jennifer H.",
              handle: "Hermitage Homeowner",
              testimonial: "Best tree service company in Nashville. Fair prices, professional crew, and they cleaned up everything. Highly satisfied.",
              imageSrc: "http://img.b2bpic.net/free-photo/it-was-hard-very-effective-day-work_329181-15213.jpg?_wi=2",
              imageAlt: "Jennifer H.",
            },
            {
              id: "6",
              name: "David K.",
              handle: "Mount Juliet Customer",
              testimonial: "Called for emergency service on a Sunday. They arrived within hours and handled everything perfectly. Outstanding service!",
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-smiling-young-woman-pointing-camera_74855-4351.jpg?_wi=2",
              imageAlt: "David K.",
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          speed={40}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="Sky Tree Services"
          leftLink={{ text: "Privacy Policy", href: "#" }}
          rightLink={{ text: "Terms of Service", href: "#" }}
        />
      </div>
    </ThemeProvider>
  );
}