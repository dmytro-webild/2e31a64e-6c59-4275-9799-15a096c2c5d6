import AboutFeaturesSplit from '@/components/sections/about/AboutFeaturesSplit';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeaturesDetailedSteps from '@/components/sections/features/FeaturesDetailedSteps';
import HeroTiltedCards from '@/components/sections/hero/HeroTiltedCards';
import MetricsSimpleCards from '@/components/sections/metrics/MetricsSimpleCards';
import PricingSplitCards from '@/components/sections/pricing/PricingSplitCards';
import TestimonialTrustCard from '@/components/sections/testimonial/TestimonialTrustCard';
import { Award, ShieldCheck, Users } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroTiltedCards
      tag="Trusted Since 1990"
      title="Tak Kee Auto Service – Where Honesty Meets Performance"
      description="Providing safe, honest, and high-quality car repair services in So Kon Po. Experience the difference of premium automotive maintenance."
      primaryButton={{
        text: "Book Appointment",
        href: "#contact",
      }}
      secondaryButton={{
        text: "Our Services",
        href: "#services",
      }}
      items={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/car-being-taking-care-workshop_23-2149580555.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/vehicle-mechanic-with-diagnostic-tool-laptop-working-truck-workshop_342744-1342.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-car-care-process_23-2149193589.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/set-work-tools-toolbox_1170-1493.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/car-repairman-wearing-white-uniform-standing-holding-wrench-that-is-essential-tool-mechanic_1150-16584.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutFeaturesSplit
      tag="About Us"
      title="A Legacy of Trust in Car Repair"
      description="Tak Kee Auto Service has been serving the local community with reliable and safe repair practices. We believe in transparency and the highest standards for every vehicle that enters our shop."
      items={[
        {
          icon: ShieldCheck,
          title: "Safety First",
          description: "Rigorous safety checks on every repair.",
        },
        {
          icon: Users,
          title: "Honest Communication",
          description: "Clear explanations of all necessary work.",
        },
        {
          icon: Award,
          title: "Quality Assured",
          description: "Experienced technicians with years of expertise.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/repairman-garage-cleans-customers-car_482257-76111.jpg"
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="services" data-section="services">
    <SectionErrorBoundary name="services">
          <FeaturesDetailedSteps
      tag="Our Services"
      title="Comprehensive Automotive Care"
      description="From routine maintenance to complex repairs, we ensure your vehicle is running at its best."
      steps={[
        {
          tag: "Diagnostic",
          title: "Advanced Diagnostics",
          subtitle: "Computer Analysis",
          description: "Modern scanning tools to identify issues accurately.",
          imageSrc: "http://img.b2bpic.net/free-photo/focused-manly-woman-is-doing-car-diagnostic-with-computer-help-auto-service_613910-17106.jpg",
        },
        {
          tag: "Maintenance",
          title: "Engine Maintenance",
          subtitle: "Full Servicing",
          description: "Oil changes, timing belts, and engine checkups.",
          imageSrc: "http://img.b2bpic.net/free-photo/mechanic-pouring-oil-lubricant-into-car-engine_1170-1675.jpg",
        },
        {
          tag: "Wheels",
          title: "Tire & Wheel Service",
          subtitle: "Road Safety",
          description: "Tire pressure checks, balancing, and alignment.",
          imageSrc: "http://img.b2bpic.net/free-photo/professional-female-auto-mechanic-is-fixing-broken-car-auto-workshop-near-window_613910-17132.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="pricing" data-section="pricing">
    <SectionErrorBoundary name="pricing">
          <PricingSplitCards
      tag="Transparency"
      title="Clear & Fair Pricing"
      description="We believe in honest quotes with no hidden costs."
      plans={[
        {
          tag: "Essential",
          price: "$800",
          period: "approx.",
          description: "Routine oil change and comprehensive safety inspection.",
          primaryButton: {
            text: "Inquire",
            href: "#contact",
          },
          featuresTitle: "Includes",
          features: [
            "Full synthetic oil",
            "Filter replacement",
            "20-point safety check",
          ],
        },
        {
          tag: "Full Service",
          price: "$2,500",
          period: "approx.",
          description: "Full diagnostic, engine tuning, and comprehensive fluid check.",
          primaryButton: {
            text: "Inquire",
            href: "#contact",
          },
          featuresTitle: "Includes",
          features: [
            "Engine diagnostic scan",
            "Full fluid top-up",
            "Brake pad inspection",
            "Battery check",
          ],
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsSimpleCards
      tag="Our Stats"
      title="Experience that Counts"
      description="Serving the community for decades with consistent quality."
      metrics={[
        {
          value: "30+",
          description: "Years of Experience",
        },
        {
          value: "5k+",
          description: "Satisfied Customers",
        },
        {
          value: "100%",
          description: "Commitment to Safety",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialTrustCard
      quote="An honest and safe garage. I trust them completely with my vehicle maintenance and repairs."
      rating={5}
      author="Mody Fu"
      avatars={[
        {
          name: "Mody Fu",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-man-car-dealership_23-2148130234.jpg",
        },
        {
          name: "Chiu Lau",
          imageSrc: "http://img.b2bpic.net/free-photo/young-businesswoman-portrait-office_1262-1506.jpg",
        },
        {
          name: "L Mary",
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-african-american-businessman_1262-20994.jpg",
        },
        {
          name: "User 4",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-business-woman-portrait_23-2149280717.jpg",
        },
        {
          name: "User 5",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-bald-call-center-man-wearing-headset-sitting-desk-with-work-tools-raising-finger-putting-hand-desk-isolated-purple-wall_141793-94408.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqSplitMedia
      tag="FAQ"
      title="Commonly Asked Questions"
      description="Have questions? We are happy to help."
      items={[
        {
          question: "Are you open on weekends?",
          answer: "We are open Monday to Saturday, until 6pm. Closed on Sundays and Public Holidays.",
        },
        {
          question: "Do I need an appointment?",
          answer: "Yes, we recommend booking an appointment to ensure we can dedicate the necessary time to your vehicle.",
        },
        {
          question: "Where are you located?",
          answer: "We are located at Lei Ka Court, 17 Caroline Hill Rd, So Kon Po.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/mechanic-showing-check-list-customer_1170-1267.jpg"
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Get in Touch"
      text="Ready to get your car serviced? Call us at 2576 9896 or book an appointment online today."
      primaryButton={{
        text: "Call Now",
        href: "tel:25769896",
      }}
      secondaryButton={{
        text: "Email Us",
        href: "mailto:info@takkeeauto.com",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
