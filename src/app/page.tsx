"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import Link from "next/link";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import HeroSplitKpi from "@/components/sections/hero/HeroSplitKpi";
import MetricCardThree from "@/components/sections/metrics/MetricCardThree";
import FeatureCardTwentyThree from "@/components/sections/feature/FeatureCardTwentyThree";
import ProductCardTwo from "@/components/sections/product/ProductCardTwo";
import TestimonialCardSix from "@/components/sections/testimonial/TestimonialCardSix";
import MediaAbout from "@/components/sections/about/MediaAbout";
import ContactSplit from "@/components/sections/contact/ContactSplit";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import {
  Shield,
  Star,
  Clock,
  CheckCircle,
  Award,
  MapPin,
  Phone,
} from "lucide-react";

const navItems = [
  { name: "Services", id: "services" },
  { name: "About", id: "about" },
  { name: "Reviews", id: "testimonials" },
  { name: "Service Areas", id: "service-areas" },
  { name: "Contact", id: "contact" },
];

export default function HomePage() {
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

      <div id="hero" data-section="hero">
        <HeroSplitKpi
          title="Expert Tree Services in Nashville, TN"
          description="Safe, Professional Tree Removal, Trimming & Storm Cleanup — Available 24/7"
          background={{ variant: "plain" }}
          kpis={[
            { value: "4.9★", label: "Customer Rating" },
            { value: "24/7", label: "Emergency Available" },
            { value: "71+", label: "Happy Customers" },
          ]}
          enableKpiAnimation={true}
          tag="Trusted Local Business"
          tagIcon={Shield}
          tagAnimation="slide-up"
          buttons={[
            { text: "Call Now: 615-568-9651", href: "tel:+1-615-568-9651" },
            { text: "Get Free Estimate", href: "#contact" },
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/soft-focus-log-sawing-german-wedding-tradition-prove-strength-teamwork-as-couple_181624-58771.jpg?_wi=1"
          imageAlt="Professional tree service crew safely removing large tree"
          mediaAnimation="slide-up"
          imagePosition="right"
          useInvertedBackground={false}
        />
      </div>

      <div id="trust" data-section="trust">
        <MetricCardThree
          title="Why Nashville Trusts Sky Tree Services"
          description="We've built our reputation on reliability, safety, and exceptional customer service"
          metrics={[
            { id: "1", icon: Star, title: "4.9 Star Rating", value: "71 Reviews" },
            { id: "2", icon: Clock, title: "Fast Response", value: "24 Hours" },
            { id: "3", icon: CheckCircle, title: "Free Estimates", value: "Always" },
            { id: "4", icon: Award, title: "Latino-Owned", value: "Local Pride" },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardTwentyThree
          title="Our Services"
          description="Comprehensive tree care solutions for Nashville homeowners"
          features={[
            {
              id: "1",
              title: "Tree Removal",
              tags: ["Safe", "Professional"],
              imageSrc: "http://img.b2bpic.net/free-photo/senior-mows-grass-yard-with-lawn-mower_1157-29769.jpg?_wi=1",
              imageAlt: "Professional tree removal",
            },
            {
              id: "2",
              title: "Tree Trimming & Pruning",
              tags: ["Health", "Safety"],
              imageSrc: "http://img.b2bpic.net/free-photo/senior-mows-grass-yard-with-lawn-mower_1157-29769.jpg?_wi=2",
              imageAlt: "Expert tree trimming",
            },
            {
              id: "3",
              title: "Stump Grinding",
              tags: ["Complete", "Restoration"],
              imageSrc: "http://img.b2bpic.net/free-photo/man-lumberjack-outside_1303-8999.jpg?_wi=1",
              imageAlt: "Professional stump grinding",
            },
            {
              id: "4",
              title: "Storm Damage Cleanup",
              tags: ["Emergency", "24/7"],
              imageSrc: "http://img.b2bpic.net/free-photo/pile-firewood-park-with-beautiful-green-trees_181624-31074.jpg?_wi=1",
              imageAlt: "Storm damage emergency service",
            },
            {
              id: "5",
              title: "Emergency Tree Service",
              tags: ["Urgent", "Available"],
              imageSrc: "http://img.b2bpic.net/free-photo/pile-firewood-park-with-beautiful-green-trees_181624-31074.jpg?_wi=2",
              imageAlt: "Emergency tree removal",
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="why-choose" data-section="why-choose">
        <ProductCardTwo
          title="Why Choose Sky Tree Services"
          description="Our commitment to excellence sets us apart in Nashville"
          products={[
            {
              id: "1",
              brand: "Service Quality",
              name: "Experienced Local Crew",
              price: "Professional & Trusted",
              rating: 5,
              reviewCount: "Certified",
              imageSrc: "http://img.b2bpic.net/free-photo/soft-focus-log-sawing-german-wedding-tradition-prove-strength-teamwork-as-couple_181624-58771.jpg?_wi=2",
              imageAlt: "Professional crew",
            },
            {
              id: "2",
              brand: "Response Time",
              name: "Fast Emergency Response",
              price: "Within Hours",
              rating: 5,
              reviewCount: "Guaranteed",
              imageSrc: "http://img.b2bpic.net/free-photo/pile-firewood-park-with-beautiful-green-trees_181624-31074.jpg?_wi=3",
              imageAlt: "Emergency service",
            },
            {
              id: "3",
              brand: "Pricing",
              name: "Affordable Pricing",
              price: "Competitive Rates",
              rating: 5,
              reviewCount: "Transparent",
              imageSrc: "http://img.b2bpic.net/free-photo/senior-mows-grass-yard-with-lawn-mower_1157-29769.jpg?_wi=3",
              imageAlt: "Value pricing",
            },
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSix
          title="What Our Customers Say"
          description="Real feedback from Nashville homeowners who trust Sky Tree Services"
          testimonials={[
            {
              id: "1",
              name: "Scott L.",
              handle: "Nashville Homeowner",
              testimonial: "Carlos and his team did an outstanding job after the Nashville ice storm. They removed damaged trees quickly and safely. Highly recommend!",
              imageSrc: "http://img.b2bpic.net/free-vector/flat-customer-service-week-horizontal-banner-template_23-2149603682.jpg?_wi=1",
              imageAlt: "Scott L.",
            },
            {
              id: "2",
              name: "Teresa Q.",
              handle: "Brentwood Resident",
              testimonial: "Fantastic job cutting two trees near our shed. The crew was professional and the cleanup was perfect. Great service!",
              imageSrc: "http://img.b2bpic.net/free-photo/charming-student-girl-good-mood-relaxing-home_343059-139.jpg?_wi=1",
              imageAlt: "Teresa Q.",
            },
            {
              id: "3",
              name: "Sarah G.",
              handle: "Madison Customer",
              testimonial: "Great service and excellent pricing. The work was done within 24 hours. They were courteous and efficient throughout.",
              imageSrc: "http://img.b2bpic.net/free-photo/happy-mature-businessman-showing-thumb-up_1262-3024.jpg?_wi=1",
              imageAlt: "Sarah G.",
            },
            {
              id: "4",
              name: "Michael R.",
              handle: "Antioch Resident",
              testimonial: "Emergency tree removal after the storm. Fast, professional, and safe. Would call them again without hesitation.",
              imageSrc: "http://img.b2bpic.net/free-psd/business-corporation-template-design_23-2151420932.jpg?_wi=1",
              imageAlt: "Michael R.",
            },
            {
              id: "5",
              name: "Jennifer H.",
              handle: "Hermitage Homeowner",
              testimonial: "Best tree service company in Nashville. Fair prices, professional crew, and they cleaned up everything. Highly satisfied.",
              imageSrc: "http://img.b2bpic.net/free-photo/it-was-hard-very-effective-day-work_329181-15213.jpg?_wi=1",
              imageAlt: "Jennifer H.",
            },
            {
              id: "6",
              name: "David K.",
              handle: "Mount Juliet Customer",
              testimonial: "Called for emergency service on a Sunday. They arrived within hours and handled everything perfectly. Outstanding service!",
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-smiling-young-woman-pointing-camera_74855-4351.jpg?_wi=1",
              imageAlt: "David K.",
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          speed={40}
        />
      </div>

      <div id="service-areas" data-section="service-areas">
        <MediaAbout
          title="Serving Greater Nashville"
          description="We proudly serve Nashville, Brentwood, Antioch, Madison, Hermitage, La Vergne, and Mount Juliet. Wherever you are in the Nashville metro area, Sky Tree Services is ready to help with professional, reliable tree care."
          tag="Service Coverage"
          tagIcon={MapPin}
          tagAnimation="slide-up"
          buttons={[
            { text: "Schedule Service Today", href: "tel:+1-615-568-9651" },
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/soft-focus-log-sawing-german-wedding-tradition-prove-strength-teamwork-as-couple_181624-58771.jpg?_wi=3"
          imageAlt="Nashville service area coverage"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Get Your Free Estimate"
          tagIcon={Phone}
          tagAnimation="slide-up"
          title="Need Tree Service Today?"
          description="Call Sky Tree Services now for a free estimate. Our team is available 24/7 for emergency tree removal and storm damage cleanup."
          background={{ variant: "sparkles-gradient" }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/soft-focus-log-sawing-german-wedding-tradition-prove-strength-teamwork-as-couple_181624-58771.jpg?_wi=4"
          imageAlt="Professional tree service"
          mediaAnimation="slide-up"
          mediaPosition="right"
          inputPlaceholder="Enter your email for updates"
          buttonText="Call 615-568-9651"
          termsText="We're available 24/7 for emergencies. Response times typically within 2-4 hours."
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