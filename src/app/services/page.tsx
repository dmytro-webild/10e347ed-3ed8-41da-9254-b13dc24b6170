"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import FeatureCardTwentyThree from "@/components/sections/feature/FeatureCardTwentyThree";
import ProductCardTwo from "@/components/sections/product/ProductCardTwo";
import MediaAbout from "@/components/sections/about/MediaAbout";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import { MapPin } from "lucide-react";

export default function ServicesPage() {
  const navItems = [
    { name: "Services", id: "services" },
    { name: "About", id: "about" },
    { name: "Reviews", id: "testimonials" },
    { name: "Service Areas", id: "service-areas" },
    { name: "Contact", id: "contact" },
  ];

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
          brandName="Sky Tree Services"
          navItems={navItems}
          button={{
            text: "Call Now",
            href: "tel:+1-615-568-9651",
          }}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardTwentyThree
          title="Our Tree Services"
          description="Professional tree care services designed to keep your Nashville property safe, healthy, and beautiful year-round"
          features={[
            {
              id: "1",
              title: "Tree Removal",
              tags: ["Safe", "Professional"],
              imageSrc: "http://img.b2bpic.net/free-photo/senior-mows-grass-yard-with-lawn-mower_1157-29769.jpg?_wi=4",
              imageAlt: "Professional tree removal",
            },
            {
              id: "2",
              title: "Tree Trimming & Pruning",
              tags: ["Health", "Safety"],
              imageSrc: "http://img.b2bpic.net/free-photo/senior-mows-grass-yard-with-lawn-mower_1157-29769.jpg?_wi=5",
              imageAlt: "Expert tree trimming",
            },
            {
              id: "3",
              title: "Stump Grinding",
              tags: ["Complete", "Restoration"],
              imageSrc: "http://img.b2bpic.net/free-photo/man-lumberjack-outside_1303-8999.jpg?_wi=2",
              imageAlt: "Professional stump grinding",
            },
            {
              id: "4",
              title: "Storm Damage Cleanup",
              tags: ["Emergency", "24/7"],
              imageSrc: "http://img.b2bpic.net/free-photo/pile-firewood-park-with-beautiful-green-trees_181624-31074.jpg?_wi=4",
              imageAlt: "Storm damage emergency service",
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="why-choose" data-section="why-choose">
        <ProductCardTwo
          title="Why We Stand Out"
          description="Experience the difference that professional expertise, local knowledge, and 24/7 availability make"
          products={[
            {
              id: "1",
              brand: "Expertise",
              name: "Certified Arborists",
              price: "Professional Standards",
              rating: 5,
              reviewCount: "Qualified",
              imageSrc: "http://img.b2bpic.net/free-photo/soft-focus-log-sawing-german-wedding-tradition-prove-strength-teamwork-as-couple_181624-58771.jpg?_wi=5",
              imageAlt: "Expert crew",
            },
            {
              id: "2",
              brand: "Safety",
              name: "Equipment & Insurance",
              price: "Full Coverage",
              rating: 5,
              reviewCount: "Protected",
              imageSrc: "http://img.b2bpic.net/free-photo/pile-firewood-park-with-beautiful-green-trees_181624-31074.jpg?_wi=5",
              imageAlt: "Safety standards",
            },
            {
              id: "3",
              brand: "Availability",
              name: "24/7 Emergency Service",
              price: "Always Ready",
              rating: 5,
              reviewCount: "Reliable",
              imageSrc: "http://img.b2bpic.net/free-photo/senior-mows-grass-yard-with-lawn-mower_1157-29769.jpg?_wi=6",
              imageAlt: "Emergency response",
            },
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="service-areas" data-section="service-areas">
        <MediaAbout
          title="Service Coverage Across Nashville Metro"
          description="From Nashville to Mount Juliet, we provide comprehensive tree services to greater Nashville area homeowners. Our local expertise ensures we understand the unique needs of each community we serve."
          tag="Service Area"
          tagIcon={MapPin}
          tagAnimation="slide-up"
          buttons={[
            {
              text: "Get Free Estimate Today",
              href: "tel:+1-615-568-9651",
            },
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/soft-focus-log-sawing-german-wedding-tradition-prove-strength-teamwork-as-couple_181624-58771.jpg?_wi=6"
          imageAlt="Nashville metro service area"
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="Sky Tree Services"
          leftLink={{
            text: "Privacy Policy",
            href: "#",
          }}
          rightLink={{
            text: "Terms of Service",
            href: "#",
          }}
        />
      </div>
    </ThemeProvider>
  );
}