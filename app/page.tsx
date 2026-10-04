import { Hero } from "@/components/hero/Hero";
import { Problem } from "@/components/sections/Problem";
import { Transformation } from "@/components/sections/Transformation";
import { WhoItsFor } from "@/components/sections/WhoItsFor";
import { Methodology } from "@/components/sections/Methodology";
import { CourseSection } from "@/components/sections/CourseSection";
import { CourseComparison } from "@/components/courses/CourseComparison";
import { CurriculumOverview } from "@/components/sections/CurriculumOverview";
import { WhatYouBuild } from "@/components/sections/WhatYouBuild";
import { Skills } from "@/components/sections/Skills";
import { BuildStack } from "@/components/sections/BuildStack";
import { AiEngineering } from "@/components/sections/AiEngineering";
import { LiveLearning } from "@/components/sections/LiveLearning";
import { Instructor } from "@/components/sections/Instructor";
import { FoundingCohort } from "@/components/sections/FoundingCohort";
import { Enrollment } from "@/components/sections/Enrollment";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <Transformation />
      <WhoItsFor />
      <CourseSection />
      <CourseComparison />
      <Methodology />
      <WhatYouBuild />
      <Skills />
      <BuildStack />
      <CurriculumOverview />
      <AiEngineering />
      <LiveLearning />
      <Instructor />
      <FoundingCohort />
      <Enrollment />
      <FaqSection />
      <FinalCta />
    </>
  );
}
