"use client"

import { CaseStudyLayout } from "@/components/case-study/CaseStudyLayout"
import { ContentSection } from "@/components/case-study/ContentSection"
import { HighlightCard } from "@/components/case-study/HighlightCard"
import { NextProject } from "@/components/case-study/NextProject"
import { Subheader } from "@/components/case-study/Typography"
import { MediaContainer } from "@/components/case-study/HelperComponents"
import { BentoGrid } from "@/components/case-study/BentoGrid"
import { MotionVideo, PlayerVideo, BrowserFrame } from "@/components/case-study/MotionMedia"

const ASSETS = "/case-studies/retrace/portfolioAssets"

function Caption({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 text-sm text-gray-500">{children}</p>
}

export default function RetraceCaseStudyPage() {
  const caseStudy = {
    title: "Retrace",
    subtitle: "Record once. Coach forever.",
    role: "XR Designer, iOS developer, Content Creation",
    duration: "About 4 weeks, XRCC 2026 (Apr 2026), Kill The Manual track",
  }

  return (
    <CaseStudyLayout
      title={caseStudy.title}
      subtitle={caseStudy.subtitle}
      role={caseStudy.role}
      duration={caseStudy.duration}
    >
      <ContentSection id="problem" title="The Problem" className="bg-gray-50">
        <div className="prose prose-gray max-w-3xl mx-auto">
          <p className="text-lg text-gray-600">
            Retrace lets an expert record a task once, then coaches every learner through it hands-free on their
            phone or smart glasses.{" "}
            <a
              href="https://retracelab.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#2e2e2e] underline underline-offset-4"
            >
              Visit retracelab.com ↗
            </a>
          </p>
          <p className="text-lg text-gray-600 mt-6">
            When experienced technicians retire, what they know walks out with them. McKinsey estimates about 42% of
            process knowledge is tacit, as cited on retracelab.com. It&apos;s the feel and finesse that manuals
            can&apos;t hold.
          </p>
          <ul className="text-lg text-gray-600 list-disc pl-6 space-y-2 mt-4">
            <li>
              <strong>Manuals don&apos;t transfer skill.</strong> You can&apos;t write down what an expert notices.
            </li>
            <li>
              <strong>Hands are busy.</strong> A learner can&apos;t scroll a phone mid-repair.
            </li>
            <li>
              <strong>New faults have no guide.</strong> When something unexpected breaks, people improvise.
            </li>
          </ul>
          <p className="text-lg text-gray-600 mt-6">
            Goal: let an expert show a task once, then coach every learner through it, hands-free.
          </p>
        </div>
      </ContentSection>

      <ContentSection id="highlights" title="Project Highlights">
        <MediaContainer className="mb-12 mt-0">
          {/* Trailer. TODO: confirm v1.2 is the trailer cut. */}
          <PlayerVideo src={`${ASSETS}/v1.2.webm`} aspect="16 / 9" className="max-w-6xl" />
        </MediaContainer>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <HighlightCard
            number="2nd"
            label="Place"
            description="at the XRCC 2026 finals in Berlin"
          />
          <HighlightCard
            number="4 weeks"
            label="Idea to app"
            description="from idea to a working app, built by a team of 2"
          />
          <HighlightCard
            number="1"
            label="App on TestFlight"
            description="working on iPhone alone or with Ray-Ban Meta glasses"
          />
        </div>
      </ContentSection>

      <ContentSection id="research" title="Choosing the Direction" className="bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <p className="text-base italic text-gray-500">Concept Exploration, Mentor Feedback</p>
          <p className="text-lg text-gray-600 mt-6">
            Before Retrace, I explored three other ideas for the hackathon: a retail sales co-pilot, a pill identifier
            for clinical staff, and an exercise HUD for older adults. Three things shaped what came next:
          </p>
          <ul className="text-lg text-gray-600 list-disc pl-6 space-y-2 mt-4">
            <li>
              <strong>Glasses only make sense when your hands are busy.</strong> Eyes-free and hands-free became the
              test for every feature.
            </li>
            <li>
              <strong>One core loop.</strong> We built just enough for a mentor to experience capture to coaching and
              give feedback.
            </li>
            <li>
              <strong>Packaging counts.</strong> The judging rubric put 25% on packaging (trailer, video,
              presentation), so the story had to demo well.
            </li>
          </ul>
        </div>
      </ContentSection>

      <ContentSection id="evolution" title="Evolution">
        <div className="prose prose-gray max-w-3xl mx-auto">
          <div>
            <Subheader>During the hackathon</Subheader>
            <ul className="text-lg text-gray-600 list-disc pl-6 space-y-2 mt-4">
              <li>
                <strong>Skills.</strong> I had never built an iOS app. Xcode and SwiftUI were new to me, and Hyun got
                me unstuck more than once.
              </li>
              <li>
                <strong>Scope.</strong> Troubleshoot mode started as a stretch feature and made it into the final app.
              </li>
            </ul>
          </div>
          <div className="pt-10">
            <Subheader>Panicking during the finals</Subheader>
            <div className="space-y-4 text-base text-gray-600 mt-2">
              <p>
                Retrace was built for glasses, but between the hackathon and the finals, the SDK update that let apps
                run on the Ray-Ban Display landed. Only my teammate had the device, so they got Retrace running on it
                while I worked on the website and content.
              </p>
              <p>
                Glasses couldn&apos;t screenshare and the glasses build was buggy, so we made the iPhone app the main
                demo and kept the glasses app as a backup.
              </p>
              <p>
                Then, at the finals, I demoed to the organiser, who said the judges would want to try it themselves.
                Suddenly the backup mattered. My teammate and I scrambled across timezones to dogfood the glasses build
                and fix the bugs.
              </p>
            </div>
          </div>
        </div>
      </ContentSection>

      <ContentSection id="solution" title="The Final Solution" className="bg-gray-50">
        <div className="prose prose-gray max-w-3xl mx-auto mb-8">
          <p className="text-lg text-gray-600">
            Retrace has three modes, designed to work without needing your hands or eyes on a screen.
          </p>
          <ul className="text-lg text-gray-600 list-disc pl-6 space-y-2 mt-4">
            <li>
              <strong>Capture.</strong> An expert narrates a task once, on glasses or phone. AI turns it into steps,
              each with its own clip.
            </li>
            <li>
              <strong>Coach.</strong> The AI watches through the learner&apos;s camera, talks them through each step,
              and moves on when it sees the step done right.
            </li>
            <li>
              <strong>Troubleshoot.</strong> With no guide, point the camera at the problem. It searches the company
              library and the web, cites sources, and coaches the fix.
            </li>
            <li>
              <strong>Privacy by design.</strong> Recordings stay in the customer&apos;s tenant, training data is
              opt-in, and there&apos;s a per-fleet kill switch.
            </li>
            <li>
              <strong>Glasses First UI.</strong> We designed within the constraints of the glasses. Your hands are
              occupied, so hands-free and eyes-free made sense from the start. The ribbon-style display is tight, so
              we used gestures to navigate. And because searching through a long list takes too long, we added voice
              search with AI.
            </li>
          </ul>
        </div>

        <BentoGrid variant="solution">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              {/* TODO: confirm Expert43ratio = Capture and Learner43ratio = Coach. */}
              <MotionVideo src={`${ASSETS}/Expert43ratio.webm`} className="rounded-lg border border-gray-200" />
              <Caption>Capture</Caption>
            </div>
            <div>
              <MotionVideo src={`${ASSETS}/Learner43ratio.webm`} className="rounded-lg border border-gray-200" />
              <Caption>Coach</Caption>
            </div>
          </div>

          <div>
            <PlayerVideo src={`${ASSETS}/RetraceGlassesDemo.webm`} aspect="16 / 9" className="rounded-lg border border-gray-200" />
            <Caption>Glasses demo</Caption>
          </div>

          <BrowserFrame iframeSrc="https://www.retracelab.com/" url="https://www.retracelab.com/" aspect="16 / 10" title="retracelab.com" />
        </BentoGrid>
      </ContentSection>

      <ContentSection id="impact" title="Outcomes">
        <div className="prose prose-gray max-w-3xl mx-auto">
          <p className="text-lg text-gray-600">
            We won <strong>Best Trailer</strong> and placed <strong>2nd overall</strong> at the XRCC 2026 finals in
            Berlin.
          </p>
          <div className="pt-6">
            <Subheader>Potential if shipped</Subheader>
            <p className="text-base text-gray-600 mt-2">
              We haven&apos;t run pilots, so these are hypotheses, not results.
            </p>
            <ul className="text-lg text-gray-600 list-disc pl-6 space-y-2 mt-4">
              <li>
                <strong>Faster ramp-up</strong> for junior technicians.
              </li>
              <li>
                <strong>Knowledge kept</strong> when experts leave.
              </li>
              <li>
                <strong>Fewer repeat visits</strong> from avoidable mistakes.
              </li>
            </ul>
          </div>
        </div>
      </ContentSection>

      <ContentSection id="retro" title="Retrospective &amp; Learnings" className="bg-gray-50">
        <div className="prose prose-gray max-w-3xl mx-auto space-y-8">
          <div>
            <Subheader>Practice rounds help</Subheader>
            <p className="text-base text-gray-600 mt-2">
              At VR/AR Association Singapore&apos;s first demo night, I fumbled lines and hit technical issues. It was
              the best prep for the finals.
            </p>
          </div>
          <div>
            <Subheader>Packaging is product work</Subheader>
            <p className="text-base text-gray-600 mt-2">
              The trailer and story carried as much weight as the build.
            </p>
          </div>
          <div>
            <Subheader>Final thoughts</Subheader>
            <p className="text-base text-gray-600 mt-2">
              Placing 2nd was great, but the best part was the community: meeting builders, seeing sharp demos, and
              learning from mentors.
            </p>
          </div>
        </div>
      </ContentSection>

      <NextProject title="AfterLifeSG" description="From a hackathon prototype to a place to remember" href="/work/afterlifesg" />
    </CaseStudyLayout>
  )
}
