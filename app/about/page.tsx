import { Icon } from '@/components/ui/Icons'
import { Section } from '@/components/ui/Section'

const team = [
  { name: "Emmanuel Asante", role: "CEO & Co-Founder", initials: "EA", desc: "10+ years in enterprise software engineering and digital strategy." },
  { name: "Ama Kofie", role: "CTO & Co-Founder", initials: "AK", desc: "Cloud architect with AWS and Google Cloud certifications." },
  { name: "Nana Yaw Boateng", role: "Head of Cybersecurity", initials: "NY", desc: "CISSP-certified security professional with Fortune 500 experience." },
  { name: "Abena Frempong", role: "Head of Design", initials: "AF", desc: "UX strategist specializing in enterprise product design systems." },
]

const values = [
  { icon: "star", title: "Excellence", desc: "We hold ourselves to the highest standard in every deliverable we produce." },
  { icon: "users", title: "Partnership", desc: "We treat every client relationship as a long-term strategic partnership." },
  { icon: "zap", title: "Innovation", desc: "We stay ahead of technology trends to bring you future-ready solutions." },
  { icon: "lock", title: "Integrity", desc: "Transparent communication and ethical practice in everything we do." },
]

export default function AboutPage() {
  return (
    <div className="pt-17.5">
      <div className="bg-linear-to-br from-bg via-surface to-[#ededef] px-6 py-20 md:py-24 text-center grid-bg">
        <div className="section-label inline-flex mx-auto">About Prospixel Digital</div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl max-w-4xl mx-auto mb-4">
          Built to <span className="gradient-text">Elevate Africa's</span> Digital Future
        </h1>
        <p className="text-text-muted max-w-lg mx-auto text-sm md:text-base leading-relaxed">
          Founded on the belief that African businesses deserve world-class technology, Prospixel Digital has been delivering enterprise-grade digital solutions since 2020.
        </p>
      </div>

      <Section>
        <div className="grid md:grid-cols-2 gap-8">
          {[
            { label: "Our Mission", icon: "target", text: "To empower businesses across Africa with enterprise-quality technology solutions that were previously only accessible to global corporations — driving economic growth, digital transformation, and sustainable competitive advantage." },
            { label: "Our Vision", icon: "zap", text: "To be recognized as Africa's leading technology partner — a company synonymous with trust, innovation, and results — powering the digital infrastructure of tomorrow's fastest-growing economies." },
          ].map((item, i) => (
            <div key={i} className="glass p-9 rounded-xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10.5 h-10.5 rounded-xl bg-linear-to-br from-primary to-accent flex items-center justify-center">
                  <Icon name={item.icon} size={20} color="white" />
                </div>
                <h3 className="text-xl">{item.label}</h3>
              </div>
              <p className="text-text-muted leading-relaxed text-sm">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <div className="bg-surface-high">
        <Section>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl">Our Core <span className="gradient-text">Values</span></h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <div key={i} className="glass p-7 rounded-xl text-center">
                <div className="w-13 h-13 rounded-xl bg-linear-to-br from-primary/10 to-accent/10 border border-primary/20 flex items-center justify-center mx-auto mb-4">
                  <Icon name={v.icon} size={24} color="#06B6D4" />
                </div>
                <h4 className="text-base mb-2.5">{v.title}</h4>
                <p className="text-text-muted text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </Section>
      </div>

      <Section>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl">Leadership <span className="gradient-text">Team</span></h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {team.map((m, i) => (
            <div key={i} className="glass glass-hover p-7 rounded-xl text-center transition-all duration-300">
              <div className="w-17 h-17 rounded-full bg-linear-to-br from-primary to-accent flex items-center justify-center mx-auto mb-5 text-xl font-syne font-extrabold text-white">
                {m.initials}
              </div>
              <h4 className="text-base mb-1">{m.name}</h4>
              <div className="text-accent text-xs font-medium mb-3">{m.role}</div>
              <p className="text-text-muted text-xs leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}