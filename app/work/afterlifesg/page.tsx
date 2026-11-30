'use client';

import { CaseStudyLayout } from "@/components/case-study/CaseStudyLayout"
import { ContentSection } from "@/components/case-study/ContentSection"
import { HighlightCard } from "@/components/case-study/HighlightCard"
import { NextProject } from "@/components/case-study/NextProject"
import { Subheader } from "@/components/case-study/Typography"
import { MediaContainer } from "@/components/case-study/HelperComponents"
import { BentoGrid } from "@/components/case-study/BentoGrid"
import { TabsSection } from "@/components/case-study/TabsSection"
import { MotionVideo, BrowserFrame } from "@/components/case-study/MotionMedia"
import { ZoomableImage } from "@/components/case-study/ZoomableImage"

const SECTIONS = ["problem", "highlights", "research", "solution", "press", "retro"]

const STRAITS_TIMES_URL =
  "https://www.straitstimes.com/tech/digital-memorial-ai-voice-bot-to-practice-mother-tongue-among-new-tech-trialled-by-govt"

export default function AfterLifeSGCaseStudyPage() {
  const caseStudy = {
    title: "AfterLifeSG",
    subtitle: "From a hackathon prototype to a place to remember",
    role: "Design Lead (plus interim PM duties during a hiring gap)",
    duration: "Apr 2025 to present",
    responsibilities: [
      "Product design",
      "Front-end implementation",
      "Information architecture",
      "Brand and art direction",
      "Partnership strategy",
      "Motion",
    ],
  }

  return (
    <CaseStudyLayout
      title={caseStudy.title}
      subtitle={caseStudy.subtitle}
      role={caseStudy.role}
      duration={caseStudy.duration}
      responsibilities={caseStudy.responsibilities}
      sections={SECTIONS}
    >
      <ContentSection id="problem" title="The Problem" className="bg-gray-50">
        <div className="prose prose-gray max-w-3xl mx-auto">
          <p className="text-lg text-gray-600">
            AfterLifeSG began as a government memorial idea and grew into a guide for remembering loved ones and
            choosing sustainable ways to say goodbye.{" "}
            <a
              href="https://afterlifesg.gov.sg"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#2e2e2e] underline underline-offset-4"
            >
              Visit afterlifesg.gov.sg ↗
            </a>
          </p>
          <p className="text-lg text-gray-600 mt-6">
            Two pressures sit behind AfterLifeSG, one for government and one for families.
          </p>
          <p className="text-lg text-gray-600 mt-4">
            <strong>Government side.</strong> Singapore is running out of land. Sustainable options like ash
            scattering exist, but adoption has plateaued.
          </p>
          <p className="text-lg text-gray-600 mt-4">
            <strong>Family side.</strong> Grieving families who visit loved ones at key periods like Qing Ming run
            into overcrowding at columbariums.
          </p>
          <p className="text-lg text-gray-600 mt-6">
            The original pitch was simple: a trusted place for remembrance, free to use and respectful of how
            Singaporean families actually grieve.
          </p>
          <p className="text-lg text-gray-600 mt-4">
            That pitch has grown. Remembering well also means choosing how to say goodbye, including sustainable
            options like ash scattering.
          </p>
        </div>
      </ContentSection>

      <ContentSection id="highlights" title="Project Highlights">
        <MediaContainer className="mb-12 mt-0">
          <MotionVideo src="/case-studies/afterlifesg/memorial-tile-motion.webm" className="max-w-6xl" />
        </MediaContainer>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <HighlightCard
            number="5,301"
            label="Visitors"
            description="and 73 published memorials in a 1-month public officer pilot (Aug to Sep 2025), promoted only through existing government channels"
          />
          <HighlightCard
            number="3"
            label="Person team"
            description="1 engineer, 1 designer and 1 PM, using AI to vibecode while keeping a high bar for craft"
          />
          <HighlightCard
            number="3 months"
            label="To launch"
            description="from kickoff to the public officer pilot, including getting buy-in internally"
          />
        </div>

        <div className="prose prose-gray max-w-3xl mx-auto mt-12">
          <ul className="text-lg text-gray-600 list-disc pl-6 space-y-2">
            <li>
              <strong>3 chapters:</strong> launch, reposition, rebrand
            </li>
            <li>
              <strong>In the news:</strong> featured in{" "}
              <a
                href={STRAITS_TIMES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#2e2e2e] underline underline-offset-4"
              >
                The Straits Times ↗
              </a>
            </li>
          </ul>
          <p className="text-base italic text-gray-500 mt-6">
            Btw, it all started as the Judges&apos; Choice at GovTech&apos;s first {"{build}"} hackathon (Mar 2025).
          </p>
        </div>
      </ContentSection>

      <ContentSection id="research" title="Research & Visioning" className="bg-gray-50">
        <div className="max-w-3xl mx-auto mb-8">
          <p className="text-base italic text-gray-500">Usability Testing, Data Analysis, Discovery Research</p>
        </div>

        <TabsSection
          tabs={[
            {
              id: "launch",
              label: "Initial Launch",
              content: (
                <div className="prose prose-gray max-w-3xl mx-auto">
                  <p className="text-lg text-gray-600">
                    <strong>Evaluative research for the public officer launch.</strong> We mainly ran usability tests
                    and worked with data.
                  </p>
                  <ul className="text-lg text-gray-600 list-disc pl-6 space-y-2 mt-4">
                    <li>
                      <strong>People wanted privacy options.</strong> I pushed for them, and memorials are now split
                      about half private, half public.
                    </li>
                  </ul>
                </div>
              ),
            },
            {
              id: "visioning",
              label: "Visioning",
              content: (
                <div className="prose prose-gray max-w-3xl mx-auto">
                  <p className="text-lg text-gray-600">
                    <strong>Visioning research on ash scattering.</strong> We ran discovery research on why people
                    chose ash scattering, and why they didn&apos;t. Two things held people back:
                  </p>
                  <ul className="text-lg text-gray-600 list-disc pl-6 space-y-2 mt-4">
                    <li>
                      <strong>No physical anchor.</strong> Nowhere to visit and pay respects afterwards.
                    </li>
                    <li>
                      <strong>Low awareness.</strong> People didn&apos;t know how the process works.
                    </li>
                  </ul>
                  <p className="text-lg text-gray-600 mt-6">
                    Our North Star is promoting ash scattering, with memorials as a supporting metric. So we flipped
                    the model: education first, then options, then name the anchor worry, then offer the memorial as
                    the answer. We also mapped partner channels like funeral directors, hospices, columbaria, and
                    diaspora communities.
                  </p>
                </div>
              ),
            },
          ]}
        />
      </ContentSection>

      <ContentSection id="solution" title="The Final Solution">
        <div className="prose prose-gray max-w-3xl mx-auto mb-8">
          <p className="text-lg text-gray-600">
            Craft runs through every part of AfterLifeSG. The final experience includes:
          </p>
          <ul className="text-lg text-gray-600 list-disc pl-6 space-y-2 mt-4">
            <li>
              <strong>A remembrance-first home page</strong> with watercolour art direction and updated messaging,
              using motion explainers to show the value of each remembrance option
            </li>
            <li>
              <strong>Ash scattering guides</strong> that frame land and sea as a comparison and explain the process
              plainly, all user tested across multiple religions
            </li>
            <li>
              <strong>Memorials as the anchor</strong>, with contributions from many people signed in through Singpass
            </li>
            <li>
              <strong>Video and audio tributes</strong>, which can be final messages. Users asked for this at scale
              during our launch, so audio plays on a retro cassette tape player
            </li>
          </ul>
        </div>
        <BentoGrid variant="solution">
          <BrowserFrame
            src="/case-studies/afterlifesg/home-recording.webm"
            url="https://www.afterlifesg.gov.sg/"
            aspect="1600 / 1004"
          />
          <BrowserFrame
            src="/case-studies/afterlifesg/ias-recording.webm"
            url="https://www.afterlifesg.gov.sg/ias"
            aspect="16 / 9"
          />
        </BentoGrid>
      </ContentSection>

      <ContentSection id="press" title="In the Press" className="bg-gray-50">
        <div className="prose prose-gray max-w-3xl mx-auto mb-8">
          <p className="text-lg text-gray-600">
            The Straits Times covered AfterLifeSG at the 2025 GovTech Innovation Day (Nov 13), where it was one of
            more than 20 tech prototypes on display.{" "}
            <a
              href={STRAITS_TIMES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#2e2e2e] underline underline-offset-4"
            >
              Read the article ↗
            </a>
          </p>
        </div>
        <MediaContainer className="mt-0" caption="Clipping from The Straits Times. Photo: Lim Yaohui, ST.">
          <ZoomableImage
            src="/case-studies/afterlifesg/straits-times-feature.webp"
            alt="Straits Times clipping headlined 'Digital memorial, mother tongue AI voice bot among new tech trialled', with a photo of the AfterLifeSG team at their GovTech Innovation Day booth"
            width={1260}
            height={872}
            className="max-w-4xl"
          />
        </MediaContainer>
      </ContentSection>

      <ContentSection id="retro" title="Retrospective &amp; Learnings">
        <div className="prose prose-gray max-w-3xl mx-auto">
          <div className="pb-8">
            <Subheader>Wearing two hats</Subheader>
            <div className="space-y-4 text-gray-600">
              <p className="text-base">
                Covering PM work gave me a new perspective and a lot more humility. The job became finding the real
                blocker, like getting buy-in from internal stakeholders, and prioritising that over just building. If
                a bottleneck can&apos;t be cleared, the product fails.
              </p>
            </div>
          </div>
        </div>
      </ContentSection>

      <NextProject title="Retrace" description="Record once. Coach forever." href="/work/retrace" />
    </CaseStudyLayout>
  )
}
