"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import Link from "next/link";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import ContactSplit from "@/components/sections/contact/ContactSplit";
import MediaAbout from "@/components/sections/about/MediaAbout";
import MetricCardThree from "@/components/sections/metrics/MetricCardThree";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import { Phone, MapPin, Clock } from "lucide-react";

const navItems = [
  { name: "Services", id: "services" },
  { name: "About", id: "about" },
  { name: "Reviews", id: "testimonials" },
  { name: "Service Areas", id: "service-areas" },
  { name: "Contact", id: "contact" },
];

export default function ContactPage() {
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

      <div id="contact-form" data-section="contact-form">
        <ContactSplit
          tag="Get Your Free Estimate"
          tagIcon={Phone}
          tagAnimation="slide-up"
          title="Need Emergency Tree Service?"
          description="Call Sky Tree Services now for a free estimate or emergency assistance. Our professional team is available 24/7 to help with any tree service needs in the Nashville area."
          background={{ variant: "sparkles-gradient" }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/soft-focus-log-sawing-german-wedding-tradition-prove-strength-teamwork-as-couple_181624-58771.jpg?_wi=8"
          imageAlt="Professional tree service"
          mediaAnimation="slide-up"
          mediaPosition="right"
          inputPlaceholder="Enter your email for updates"
          buttonText="Call 615-568-9651"
          termsText="We're available 24/7 for emergencies. Response times typically within 2-4 hours."
        />
      </div>

      <div id="contact-info" data-section="contact-info">
        <MediaAbout
          title="Contact Information"
          description="Sky Tree Services LLC, 3037 Runabout Dr, Nashville, TN 37217. We serve Nashville, Brentwood, Antioch, Madison, Hermitage, La Vergne, and Mount Juliet. Open 24 hours for emergencies."
          tag="Get in Touch"
          tagIcon={MapPin}
          tagAnimation="slide-up"
          buttons={[
            { text: "Call Now: 615-568-9651", href: "tel:+1-615-568-9651" },
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/pile-firewood-park-with-beautiful-green-trees_181624-31074.jpg?_wi=6"
          imageAlt="Nashville service area"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact-hours" data-section="contact-hours">
        <MetricCardThree
          title="Service Hours & Availability"
          description="We're ready to help whenever you need us"
          metrics={[
            { id: "1", icon: Clock, title: "Daily Hours", value: "24/7 Open" },
            { id: "2", icon: Phone, title: "Phone", value: "615-568-9651" },
            { id: "3", icon: MapPin, title: "Emergency", value: "Always Ready" },
            { id: "4", icon: Clock, title: "Response", value: "2-4 Hours" },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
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