import AboutTextSplit from '@/components/sections/about/AboutTextSplit';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqSimple from '@/components/sections/faq/FaqSimple';
import FeaturesMediaCards from '@/components/sections/features/FeaturesMediaCards';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import MetricsFeatureCards from '@/components/sections/metrics/MetricsFeatureCards';
import PricingHighlightedCards from '@/components/sections/pricing/PricingHighlightedCards';
import TestimonialTrustCard from '@/components/sections/testimonial/TestimonialTrustCard';

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      tag="Experience the Thrill"
      title="Your Ultimate Summer Escape"
      description="Dive into refreshing fun at AquaPulse. From heart-pounding slides to relaxing rivers, we have the perfect wave for everyone."
      primaryButton={{
        text: "Get Tickets",
        href: "#pricing",
      }}
      secondaryButton={{
        text: "View Park Map",
        href: "#about",
      }}
      testimonials={[
        {
          name: "Alex J.",
          handle: "@alexj",
          text: "The fastest slide I have ever been on!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/adorable-lovely-brunette-girl-white-tank-top-trendy-accessories-posing-with-eyes-closed-with-exotic-trees-portrait-charming-tanned-young-woman-spending-time-outside-morning_197531-3082.jpg",
        },
        {
          name: "Sarah M.",
          handle: "@sarahm",
          text: "Great clean facilities for the whole family.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/debonair-girl-talking-phone-while-sitting-grass-outdoor-photo-smiling-lovable-woman-with-cup-coffee_197531-20059.jpg",
        },
        {
          name: "Mike R.",
          handle: "@miker",
          text: "Perfect getaway for a hot weekend.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-girl-sitting-posing-her-rollerblades_23-2148638261.jpg",
        },
        {
          name: "Linda K.",
          handle: "@lindak",
          text: "My kids absolutely loved the splash zone.",
          rating: 4,
          imageSrc: "http://img.b2bpic.net/free-photo/stunning-girl-trendy-attire-smiling-photoshoot-forest-adorable-female-model-hat-enjoying-good-day-park_197531-10454.jpg",
        },
        {
          name: "David B.",
          handle: "@davidb",
          text: "Well managed and plenty of lifeguards.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-young-woman-resting-park_329181-8719.jpg",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/front-view-girl-playing-fountain_23-2148265969.jpg"
    />
  </div>

  <div id="about" data-section="about">
      <AboutTextSplit
      title="Splash Into Adventure"
      descriptions={[
        "AquaPulse is the premier destination for summer excitement, blending adrenaline-filled slides with serene tropical landscapes.",
        "Our park is committed to safety, cleanliness, and endless entertainment for all ages. Join us for a day of unforgettable sunshine and splashes!",
      ]}
      primaryButton={{
        text: "See Safety Info",
        href: "#faq",
      }}
    />
  </div>

  <div id="features" data-section="features">
      <FeaturesMediaCards
      tag="Our Attractions"
      title="Something for Everyone"
      description="Whether you are seeking a rush or a chill, we have you covered."
      items={[
        {
          title: "Turbo Slides",
          description: "High-speed drops and winding turns for thrill seekers.",
          imageSrc: "http://img.b2bpic.net/free-photo/children-playing-home-swimming-pool-summer_169016-38336.jpg",
        },
        {
          title: "Lazy Rivers",
          description: "Drift along and enjoy the sun in our gentle streams.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-leaning-boyfriend-reading-book_23-2148179223.jpg",
        },
        {
          title: "Splash Zone",
          description: "Safe, shallow fun for our littlest swimmers.",
          imageSrc: "http://img.b2bpic.net/free-photo/little-girls-play-fountain-splashes-water_169016-13019.jpg",
        },
      ]}
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingHighlightedCards
      tag="Pricing"
      title="Plan Your Day"
      description="Flexible passes for families and groups."
      plans={[
        {
          tag: "Basic",
          price: "$39",
          description: "Entry for one person, full-day access.",
          features: [
            "Full park access",
            "Standard entry",
          ],
          primaryButton: {
            text: "Select",
            href: "#contact",
          },
        },
        {
          tag: "Pro",
          price: "$59",
          description: "All access plus fast track pass.",
          features: [
            "Full park access",
            "Fast track pass",
            "1 meal voucher",
          ],
          highlight: "Best Value",
          primaryButton: {
            text: "Select",
            href: "#contact",
          },
        },
      ]}
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricsFeatureCards
      tag="Park Stats"
      title="Experience by the Numbers"
      description="Join thousands of happy visitors every season."
      metrics={[
        {
          value: "20+",
          title: "Attractions",
          features: [
            "Water slides",
            "Pools",
            "Splash zones",
          ],
        },
        {
          value: "5M+",
          title: "Happy Guests",
          features: [
            "Family visits",
            "Day passes",
            "Annual memberships",
          ],
        },
      ]}
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSimple
      tag="Questions?"
      title="Visitor Guide"
      description="Everything you need to know before you visit."
      items={[
        {
          question: "Are life jackets provided?",
          answer: "Yes, life jackets are available at no extra cost throughout the park.",
        },
        {
          question: "Can we bring outside food?",
          answer: "Personal coolers are permitted in designated picnic areas.",
        },
        {
          question: "What happens if it rains?",
          answer: "Most rides stay open, but we offer rain-checks for major storms.",
        },
      ]}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialTrustCard
      quote="The absolute highlight of our family summer. The children never wanted to leave the Splash Zone!"
      rating={5}
      author="The Thompson Family"
      avatars={[
        {
          name: "Sarah",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-attractive-couple-hiding-inflatable-mattress-while-their-tropical-trip-husband-wife-having-fun-vacations_662251-1916.jpg",
        },
        {
          name: "Mark",
          imageSrc: "http://img.b2bpic.net/free-photo/joyful-caucasian-girl-with-casual-hairstyle-posing-with-smile-outdoor-photo-attractive-dark-haired-lady-laughing-nature_197531-8766.jpg",
        },
        {
          name: "Chloe",
          imageSrc: "http://img.b2bpic.net/free-photo/summer-rest-young-man-his-kid-swimming-pool_259150-58422.jpg",
        },
        {
          name: "Liam",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-holding-pizza-swimming-float_23-2148226224.jpg",
        },
        {
          name: "Emma",
          imageSrc: "http://img.b2bpic.net/free-photo/man-woman-smiling-camera-swimming-pool_259150-60560.jpg",
        },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCta
      tag="Plan Your Trip"
      text="Ready to make a splash? Book your tickets online today and avoid the queues."
      primaryButton={{
        text: "Book Now",
        href: "#",
      }}
      secondaryButton={{
        text: "Contact Us",
        href: "#",
      }}
    />
  </div>
    </>
  );
}
