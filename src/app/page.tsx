"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Award, Briefcase, CalendarCheck, CheckCircle, HelpCircle, Lightbulb, LineChart, Mic, TrendingUp, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="largeSizeMediumTitles"
        background="floatingGradient"
        cardStyle="soft-shadow"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-vector/customer-support-logo-branding-identity-corporate-vector-design_460848-16648.jpg"
      logoAlt="Rehearse App Logo"
      brandName="Rehearse"
      button={{
        text: "Get Started",
        href: "#pricing",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "canvas-reveal",
      }}
      title="Master Your Interview. Land Your Dream Job."
      description="Rehearse is your AI-powered performance coach, providing realistic mock interviews, instant feedback on content and delivery, and a clear path to improvement."
      buttons={[
        {
          text: "Get Started Free",
          href: "#pricing",
        },
        {
          text: "Learn More",
          href: "#features",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/headshot-fashionable-young-man-with-laptop-computer-using-high-speed-internet-connection-lunch-cozy-cafe-interior_273609-1945.jpg",
          alt: "Sarah Johnson",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-handsome-young-man-with-arms-crossed-holding-white-headphone-around-his-neck_23-2148096439.jpg",
          alt: "Michael Chen",
        },
        {
          src: "http://img.b2bpic.net/free-photo/blonde-girl-graduation-gown-cap-holding-hands-waist-looking-cute_176474-82507.jpg",
          alt: "Emily Rodriguez",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-young-businessman-lean-grey-wall-holding-laptop-hand_197531-348.jpg",
          alt: "David Kim",
        },
        {
          src: "http://img.b2bpic.net/free-photo/businessman-connects-with-shareholders-via-video-call-discuss-budget-planning_482257-123829.jpg",
          alt: "Robert Green",
        },
      ]}
      avatarText="Join thousands of successful job seekers"
      imageSrc="http://img.b2bpic.net/free-vector/translator-app-screens_23-2148649628.jpg"
      imageAlt="Rehearse AI Interview Coaching App Dashboard"
      mediaAnimation="slide-up"
      marqueeItems={[
        {
          type: "text",
          text: "AI Coaching",
        },
        {
          type: "text",
          text: "Instant Feedback",
        },
        {
          type: "text",
          text: "Personalized Practice",
        },
        {
          type: "text",
          text: "Career Advancement",
        },
        {
          type: "text",
          text: "Confidence Boost",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Why Rehearse?"
      description={[
        "In today's competitive job market, standing out in an interview is tougher than ever. Traditional coaching is expensive, and generic online tools fall short.",
        "Rehearse bridges this gap, offering personalized, interactive interview practice accessible to everyone. We target the critical 22-32 age group, helping first-job seekers and career changers overcome performance anxiety with tailored, data-driven feedback.",
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          icon: Mic,
          title: "Realistic Mock Interviews",
          description: "Practice with AI-driven voice interviews tailored to your specific job description and resume. Experience real-time questions, just like in a live interview.",
        },
        {
          icon: Award,
          title: "Smart Performance Scoring",
          description: "Get instant, objective feedback on your answers. We analyze content (relevance, specificity, STAR format) and delivery (filler words, pace, confidence).",
        },
        {
          icon: HelpCircle,
          title: "Annotated Transcripts",
          description: "Receive a full written transcript of your session with detailed improvement notes and suggestions, helping you pinpoint areas for growth.",
        },
        {
          icon: Briefcase,
          title: "Role-Specific Questions",
          description: "Upload any job description and your resume. Rehearse generates behavioral and technical questions highly relevant to the role you're applying for.",
        },
        {
          icon: TrendingUp,
          title: "Track Your Improvement",
          description: "Monitor your progress over multiple sessions with clear performance trajectories. See how your scores improve and build confidence over time.",
        },
        {
          icon: Lightbulb,
          title: "AI Voice Interaction",
          description: "Leverage advanced AI voice technology for natural, intuitive practice. Our system understands and responds, making practice sessions feel real.",
        },
      ]}
      title="How Rehearse Helps You Shine"
      description="Our AI-powered platform gives you the edge you need to confidently answer tough questions, master your delivery, and track your progress."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "1",
          icon: LineChart,
          title: "Avg. Score Increase",
          value: "35%",
        },
        {
          id: "2",
          icon: Users,
          title: "Active Users",
          value: "20K+",
        },
        {
          id: "3",
          icon: CheckCircle,
          title: "Job Offer Rate",
          value: "2.5x",
        },
        {
          id: "4",
          icon: CalendarCheck,
          title: "Sessions Completed",
          value: "100K+",
        },
      ]}
      title="Impact by the Numbers"
      description="Our users are achieving remarkable success, transforming their interview performance and career prospects."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg",
        },
        {
          id: "2",
          name: "Michael C.",
          imageSrc: "http://img.b2bpic.net/free-photo/confident-successful-middle-aged-business-leader_1262-4872.jpg",
        },
        {
          id: "3",
          name: "Emily R.",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-photo-young-students-wearing-graduation-cap-holding-tea-cup_114579-92488.jpg",
        },
        {
          id: "4",
          name: "David K.",
          imageSrc: "http://img.b2bpic.net/free-photo/funny-cheerful-young-girl-with-short-hair-wearing-white-polo-shirt-looking-camera-sticking-out-tongue_141793-46068.jpg",
        },
        {
          id: "5",
          name: "Jessica L.",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-happy-middle-aged-business-leader_1262-4823.jpg",
        },
        {
          id: "6",
          name: "Alex P.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-happy-businessman-suit-showing-large-size-object-shaping-big-thing-with-hands-look-pl_1258-145008.jpg",
        },
      ]}
      cardTitle="Hear From Our Users"
      cardTag="Success Stories"
      cardAnimation="slide-up"
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "monthly",
          title: "Monthly Access",
          price: "$14.99",
          period: "/month",
          features: [
            "Unlimited mock interviews",
            "Full voice analysis & transcripts",
            "Personalized question generation",
            "Progress tracking & insights",
            "Cancel anytime",
          ],
          button: {
            text: "Start Monthly",
          },
          imageSrc: "http://img.b2bpic.net/free-vector/polaroid-icon_23-2147504467.jpg",
          imageAlt: "Basic Plan illustration",
        },
        {
          id: "sprint",
          title: "30-Day Sprint",
          price: "$39",
          period: "one-time",
          features: [
            "All Monthly Access features",
            "Optimized for short-term job search",
            "Focused practice for 30 days",
            "Ideal for interview deadlines",
            "One-time payment",
          ],
          button: {
            text: "Get 30-Day Access",
          },
          imageSrc: "http://img.b2bpic.net/free-vector/colorful-hand-drawn-productivity-concept_23-2147967535.jpg",
          imageAlt: "Sprint Plan illustration",
        },
      ]}
      title="Choose Your Path to Success"
      description="Flexible plans designed to fit your job search timeline and budget."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "State University Career Services",
        "Tech Institute Placement",
        "Global Business School",
        "Community College Career Hub",
        "Innovation Academy",
        "Future Leaders Program",
        "University of Excellence",
        "Success Pathways Institute",
      ]}
      title="Trusted by Leading Career Centers"
      description="We partner with universities and educational institutions to empower the next generation of professionals."
      speed={35}
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "How does Rehearse generate personalized questions?",
          content: "Rehearse uses advanced AI to analyze the job description you upload and your resume. It identifies key skills, responsibilities, and experience, then generates behavioral and technical questions directly relevant to your target role.",
        },
        {
          id: "2",
          title: "What kind of feedback does the AI provide?",
          content: "Our AI provides instant, detailed feedback on two main areas: content (relevance, specificity, STAR method application) and delivery (speaking pace, use of filler words, confidence markers). You'll also receive an annotated transcript.",
        },
        {
          id: "3",
          title: "Can I track my progress over time?",
          content: "Yes! Rehearse tracks your performance across multiple sessions. You'll see a clear trajectory of your improvement, score changes, and specific areas where you've grown, helping you stay motivated.",
        },
        {
          id: "4",
          title: "Is Rehearse suitable for all career levels?",
          content: "While designed to be highly beneficial for first-job seekers and career transitions (22-32 age range), Rehearse can assist professionals at any stage looking to refine their interview skills and overcome performance anxiety.",
        },
        {
          id: "5",
          title: "How does the subscription work?",
          content: "We offer a monthly subscription for continuous access at $14.99/month, or a 30-day sprint package for $39, perfect for focused preparation leading up to an interview.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find answers to common questions about Rehearse and how it can help you prepare for your next interview."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "radial-gradient",
      }}
      tag="Ready to Rehearse?"
      title="Start Your Free Interview Prep Today!"
      description="Unlock your full potential and walk into your next interview with complete confidence. No credit card required to begin."
      buttons={[
        {
          text: "Sign Up Now",
          href: "#",
        },
        {
          text: "Contact Sales",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoSrc="http://img.b2bpic.net/free-vector/customer-support-logo-branding-identity-corporate-vector-design_460848-16648.jpg"
      logoAlt="Rehearse App Logo"
      logoText="Rehearse"
      columns={[
        {
          title: "Product",
          items: [
            {
              label: "Features",
              href: "#features",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
            {
              label: "How It Works",
              href: "#about",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Testimonials",
              href: "#testimonials",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Resources",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Support",
              href: "#",
            },
            {
              label: "Blog",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Rehearse. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
