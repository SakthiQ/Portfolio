import { SectionHeading } from "../SectionHeading";
import { site } from "@/lib/site";

// Every fact here comes from the resume, the project write-ups or the timeline.
export function About() {
  return (
    <section id="about" className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-x-16 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading title="About" />
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
          <p>
            I like the parts of software that have to be right. Two patients must never get the same slot, a backup has to
            restore, and an AI answer needs evidence behind every sentence.
          </p>
          <p>
            I mostly write Python with FastAPI and Java with Spring Boot, and React with TypeScript on the front end. From May to
            July 2026 I was an AI intern at Hexaware Technologies, building agents in Oracle Fusion Cloud.
          </p>
          <p>
            I write a lot of tests: 515 in ATTS-RAG and 406 in the Healthcare Manager. I also write down what a project can’t do
            yet, because that’s usually the first thing the next person needs to know.
          </p>
          <p>
            Outside code, I ran LinkedIn outreach for a student club at VIT and helped its Instagram grow by more than 1,500
            followers. Otherwise it’s football, cricket and Red Dead Redemption 2.
          </p>
          <p>
            <a href={site.resume} target="_blank" rel="noreferrer" className="link">
              Read my resume (PDF)
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
