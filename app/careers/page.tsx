import { Icon } from '@/components/ui/Icons'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'

const jobs = [
  { title: "Senior Full-Stack Engineer", type: "Full-time", dept: "Engineering", loc: "Accra, Ghana (Hybrid)" },
  { title: "Cloud Solutions Architect", type: "Full-time", dept: "Cloud", loc: "Remote (Ghana)" },
  { title: "UI/UX Designer", type: "Full-time", dept: "Design", loc: "Accra, Ghana" },
  { title: "Cybersecurity Analyst", type: "Full-time", dept: "Security", loc: "Accra, Ghana" },
  { title: "Software Engineering Intern", type: "Internship", dept: "Engineering", loc: "Accra, Ghana" },
  { title: "Graduate Trainee Program", type: "Graduate", dept: "Multiple", loc: "Accra, Ghana" },
]

export default function CareersPage() {
  return (
    <div className="pt-17.5">
      <div className="bg-linear-to-br from-bg via-surface to-[#f6f6f7] px-6 py-20 md:py-24 text-center grid-bg">
        <div className="section-label inline-flex mx-auto">Join Our Team</div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl max-w-4xl mx-auto mb-4">
          Build the Future of <span className="gradient-text">African Tech</span>
        </h1>
        <p className="text-text-muted max-w-lg mx-auto text-sm md:text-base leading-relaxed">
          Join a team of passionate technologists solving real problems across Africa's fastest-growing economies.
        </p>
      </div>

      <Section>
        <div className="flex flex-col gap-4">
          {jobs.map((job, i) => (
            <div key={i} className="glass glass-hover p-6 md:p-7 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-all duration-300 cursor-pointer">
              <div>
                <h3 className="text-base mb-2">{job.title}</h3>
                <div className="flex gap-2.5 flex-wrap">
                  {[job.type, job.dept, job.loc].map((tag, j) => (
                    <span key={j} className="tag bg-primary/10 border border-primary/20 text-text-muted text-[11px]">{tag}</span>
                  ))}
                </div>
              </div>
              <Button variant="primary" className="px-5 py-2.5 rounded-lg text-xs shrink-0">
                Apply Now
              </Button>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}