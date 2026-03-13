"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import HeroOverlay from "@/components/sections/hero/HeroOverlay";
import ProductCardFour from "@/components/sections/product/ProductCardFour";
import FeatureCardTwentyOne from "@/components/sections/feature/FeatureCardTwentyOne";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import InlineImageSplitTextAbout from "@/components/sections/about/InlineImageSplitTextAbout";
import TestimonialCardTwelve from "@/components/sections/testimonial/TestimonialCardTwelve";
import ContactSplit from "@/components/sections/contact/ContactSplit";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import { Sparkles, Star, Award, Heart, Mail } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-shift"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
      contentWidth="compact"
      sizing="mediumLargeSizeLargeTitles"
      background="grid"
      cardStyle="solid"
      primaryButtonStyle="flat"
      secondaryButtonStyle="glass"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          navItems={[
            { name: "Shop", id: "shop" },
            { name: "About", id: "about" },
            { name: "Collections", id: "collections" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="TheVetal"
          bottomLeftText="Crafted with Purpose"
          bottomRightText="hello@thevetal.com"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroOverlay
          title="TheVetal. Elevated Everyday."
          description="Premium contemporary clothing designed for the modern lifestyle. Timeless pieces that blend quality craftsmanship with contemporary style."
          tag="New Collection"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            { text: "Shop Now", href: "#products" },
            { text: "Learn More", href: "#about" }
          ]}
          buttonAnimation="blur-reveal"
          imageSrc="http://img.b2bpic.net/free-photo/beautiful-fashion-woman-posing-with-elegant-suit_1328-3289.jpg"
          imageAlt="TheVetal clothing collection showcase"
          showDimOverlay={true}
          showBlur={true}
          className="min-h-screen"
          containerClassName="max-w-7xl mx-auto px-4 py-20"
          titleClassName="text-5xl md:text-7xl font-bold mb-6"
          descriptionClassName="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl"
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardFour
          title="Featured Collection"
          description="Discover our curated selection of premium clothing pieces crafted with attention to detail."
          tag="Limited Edition"
          tagIcon={Star}
          tagAnimation="slide-up"
          buttons={[{ text: "View All", href: "/shop" }]}
          buttonAnimation="blur-reveal"
          products={[
            {
              id: "product-1",              name: "Essential Organic Tee",              price: "$49",              variant: "Multiple Colors",              imageSrc: "http://img.b2bpic.net/free-photo/fashion-stylish-beautiful-young-brunette-woman-model-summer-hipster-casual-clothes-posing-sitting-asphalt_158538-15077.jpg",              imageAlt: "Essential organic t-shirt"
            },
            {
              id: "product-2",              name: "Premium Hoodie",              price: "$89",              variant: "Charcoal & Black",              imageSrc: "http://img.b2bpic.net/free-photo/handsome-smiling-hipster-man-posing-studio_158538-25608.jpg",              imageAlt: "Premium comfort hoodie"
            },
            {
              id: "product-3",              name: "Modern Cargo Pants",              price: "$79",              variant: "Olive & Navy",              imageSrc: "http://img.b2bpic.net/free-photo/pretty-woman-outdoor_624325-1261.jpg",              imageAlt: "Contemporary cargo pants"
            },
            {
              id: "product-4",              name: "Windbreaker Jacket",              price: "$119",              variant: "Black & Sand",              imageSrc: "http://img.b2bpic.net/free-photo/happy-couple-together-road-trip_23-2148783402.jpg",              imageAlt: "Versatile windbreaker jacket"
            }
          ]}
          gridVariant="bento-grid"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          carouselMode="buttons"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwentyOne
          title="Why Choose TheVetal"
          description="We stand for quality, sustainability, and contemporary design. Every piece is crafted with intention."
          tag="Our Commitment"
          tagIcon={Award}
          tagAnimation="slide-up"
          buttons={[{ text: "Explore Our Story", href: "#about" }]}
          buttonAnimation="blur-reveal"
          imageSrc="http://img.b2bpic.net/free-photo/young-man-buying-cloths-paying-with-cash-shop_1303-19854.jpg"
          imageAlt="TheVetal design team workspace"
          mediaAnimation="slide-up"
          mediaPosition="right"
          useInvertedBackground={false}
          accordionItems={[
            {
              id: "quality",              title: "Premium Quality Materials",              content: "We source only the finest fabrics from certified suppliers. Each garment undergoes rigorous quality control to ensure excellence in every stitch and seam."
            },
            {
              id: "sustainability",              title: "Sustainable Practices",              content: "Our commitment to environmental responsibility guides every decision. We use eco-friendly production methods and sustainable materials whenever possible."
            },
            {
              id: "design",              title: "Contemporary Design",              content: "Our design team creates timeless pieces that transcend trends. We believe in minimalist aesthetics combined with functional innovation."
            },
            {
              id: "ethics",              title: "Ethical Manufacturing",              content: "We partner with manufacturers who uphold fair labor standards and ethical practices. Supporting our supply chain means supporting global communities."
            }
          ]}
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted by Fashion Communities"
          description="Discover why thousands of customers choose TheVetal for their everyday wardrobe."
          tag="Featured In"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          names={[
            "Vogue",            "GQ Magazine",            "Fashion Weekly",            "Style Insider",            "Contemporary Design",            "Trend Forward",            "Fashion Today",            "Modern Apparel"
          ]}
          showCard={true}
          speed={40}
        />
      </div>

      <div id="about" data-section="about">
        <InlineImageSplitTextAbout
          heading={[
            {
              type: "text",              content: "TheVetal was born from a vision to create clothing that transcends the ordinary. We believe in the power of quality, design, and sustainability combined. Every collection tells a story of dedication, craftsmanship, and our commitment to reshaping the future of contemporary fashion."
            }
          ]}
          buttons={[{ text: "Shop Collection", href: "/shop" }]}
          buttonAnimation="blur-reveal"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwelve
          testimonials={[
            {
              id: "testimonial-1",              name: "Sarah Johnson",              imageSrc: "http://img.b2bpic.net/free-photo/horizontal-portrait-beautiful-fashionable-teenage-girl-with-fair-hair_176532-8114.jpg",              imageAlt: "Sarah Johnson"
            },
            {
              id: "testimonial-2",              name: "Marcus Chen",              imageSrc: "http://img.b2bpic.net/free-photo/young-handsome-man-grey-shirt-looking-aside-smiling-confident-with-arms-crossed-chest_141793-55366.jpg",              imageAlt: "Marcus Chen"
            },
            {
              id: "testimonial-3",              name: "Emma Williams",              imageSrc: "http://img.b2bpic.net/free-photo/young-fashion-woman-outdoor_624325-120.jpg",              imageAlt: "Emma Williams"
            },
            {
              id: "testimonial-4",              name: "David Thompson",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-handsome-stylish-smiling-male-elegant-black-suit-dark-background_613910-14660.jpg",              imageAlt: "David Thompson"
            },
            {
              id: "testimonial-5",              name: "Jessica Garcia",              imageSrc: "http://img.b2bpic.net/free-photo/vertical-shot-confident-young-businesswoman-making-phone-call-standing-street-talking-t_1258-125273.jpg",              imageAlt: "Jessica Garcia"
            },
            {
              id: "testimonial-6",              name: "Ahmed Hassan",              imageSrc: "http://img.b2bpic.net/free-photo/black-businessman-sad-expression_1194-2739.jpg",              imageAlt: "Ahmed Hassan"
            }
          ]}
          cardTitle="Loved by Our Community"
          cardTag="Customer Reviews"
          cardTagIcon={Heart}
          cardAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Stay Updated"
          title="Join Our Community"
          description="Get early access to new collections, exclusive offers, and fashion inspiration delivered to your inbox."
          tagIcon={Mail}
          tagAnimation="slide-up"
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={false}
          mediaPosition="right"
          mediaAnimation="slide-up"
          inputPlaceholder="Enter your email"
          buttonText="Subscribe"
          termsText="By subscribing, you agree to our Privacy Policy and Terms of Service."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="TheVetal"
          leftLink={{ text: "Privacy Policy", href: "#" }}
          rightLink={{ text: "hello@thevetal.com", href: "mailto:hello@thevetal.com" }}
        />
      </div>
    </ThemeProvider>
  );
}
