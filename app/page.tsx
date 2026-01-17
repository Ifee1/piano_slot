import { HeroPage } from "./components/Hero";
import { HowItWorks } from "@/components/howItWorks";
import { WhyLearnWithUs } from "@/components/whyLearnWithUs";
import { Testimonial } from "@/components/testimonial";
import { Footer } from "@/components/footer";
import { Instructors } from "@/components/instructors";

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <HeroPage />
      {/* How it works */}
      <HowItWorks
        title="Start your piano journey in three simple steps"
        description="From choosing your instructor to reserving your lesson, booking is designed to feel natural — so you can focus on playing, not paperwork."
        features={[
          {
            id: "feature-1",
            heading: "Choose your Instructor",
            description:
              " Browse experienced piano teachers and find someone who understands your goals and helps you grow with confidence.",
            image: "/instructor1.png",
          },
          {
            id: "feature-2",
            heading: "Pick a time that fits your rhythm",
            description:
              "Explore available lesson slots and reserve the one that works best for your schedule.",
            image: "/pickTimenmn.png",
          },
          {
            id: "feature-3",
            heading: "Start Learning with Confidence",
            description:
              "Show up ready to play — your instructor will guide each step, whether you're beginning or returning to the keys.",
            image: "/start.png",
          },
        ]}
      />

      {/* WHY LEARN WITH US */}
      <WhyLearnWithUs
        title=" Why Learn With Us"
        description="Learning piano is more than memorizing notes — it’s discovering confidence
        through small, steady progress. Our instructors create a space where you can grow at your pace, feel supported,
        and rediscover the joy of playing — whether you're beginning for the first time,
        or returning to the keys after years away."
        imageSrc="/why.jpg"
        imageAlt="studentLearningUnderAMentor"
        buttonPrimary={{
          text: "Book Your First Lesson",
          href: "/book",
        }}
      />

      {/* TESTIMONIAL SECTION */}
      <Testimonial />

      {/* Meet The Instructors */}
      <Instructors
        title="Meet Your Instructors"
        description=" Every instructor brings patience, encouragement, and experience — so
          whether you're learning for the first time or returning after years,
          you're in good hands."
      />

      {/* Footer */}
      <Footer
        heading="Ready to Start Your Piano Journey?"
        description="Take the first step — small, steady progress begins with one lesson.
          We’ll guide you every note of the way."
        button={{
          text: "Book your First Lesson",
          url: "/book",
        }}
      />
    </div>
  );
}
