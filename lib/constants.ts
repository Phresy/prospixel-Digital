export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Pricing", href: "/pricing" },
  { label: "Managed IT", href: "/managed-it" },
  { label: "Hosting", href: "/hosting" },
  { label: "Domains", href: "/domains" },
  { label: "AI Solutions", href: "/ai" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
]

export const SERVICES = [
  { icon: "code", title: "Software Development", desc: "Custom enterprise software, ERP systems, and business automation solutions built for scale." },
  { icon: "globe", title: "Web Development", desc: "Corporate websites, web applications, and e-commerce platforms with modern UX." },
  { icon: "smartphone", title: "Mobile Development", desc: "Native and cross-platform Android & iOS applications that delight users." },
  { icon: "bar-chart", title: "Data Analytics", desc: "Business intelligence dashboards, reporting systems, and data pipeline architecture." },
  { icon: "wifi", title: "Network Engineering", desc: "Enterprise network architecture, administration, and infrastructure optimization." },
  { icon: "cloud", title: "Cloud Solutions", desc: "Cloud migration, DevOps, containerization, and multi-cloud infrastructure management." },
  { icon: "shield", title: "Cybersecurity", desc: "Penetration testing, security audits, compliance, and enterprise security frameworks." },
  { icon: "cpu", title: "AI Solutions", desc: "Machine learning models, AI chatbots, automation workflows, and intelligent systems." },
  { icon: "briefcase", title: "IT Consulting", desc: "Digital transformation strategy, technology roadmaps, and enterprise architecture advisory." },
  { icon: "megaphone", title: "Digital Marketing", desc: "SEO, performance marketing, content strategy, and growth-focused digital campaigns." },
]

export const REVENUE_SERVICES = [
  { icon: "settings", title: "Website Maintenance", price: "From GH₵ 299/mo", desc: "Monthly maintenance plans keeping your site fast, secure, and updated.", badge: "Popular" },
  { icon: "server", title: "Managed IT Services", price: "From GH₵ 799/mo", desc: "Full IT management with proactive monitoring and dedicated support teams.", badge: "Best Value" },
  { icon: "cloud", title: "Cloud Monitoring", price: "From GH₵ 499/mo", desc: "24/7 cloud infrastructure monitoring with automated incident response.", badge: null },
  { icon: "headphones", title: "Technical Support", price: "From GH₵ 199/mo", desc: "Priority support packages with guaranteed SLA response times.", badge: null },
  { icon: "layers", title: "Web Hosting", price: "From GH₵ 49/mo", desc: "High-performance hosting with 99.9% uptime, CDN, and SSL included.", badge: null },
  { icon: "globe", title: "Domain Registration", price: "From GH₵ 120/yr", desc: "Register, transfer, and manage all your domains in one place.", badge: null },
  { icon: "zap", title: "SaaS Products", price: "From GH₵ 99/mo", desc: "Access our growing suite of business software products on subscription.", badge: "New" },
]

export const WHY_ITEMS = [
  { icon: "award", title: "Certified Professionals", desc: "Our team holds certifications from AWS, Google, Microsoft, Cisco, and CompTIA." },
  { icon: "lock", title: "Enterprise Security", desc: "Military-grade encryption, compliance frameworks, and security-first architecture." },
  { icon: "headphones", title: "24/7 Support", desc: "Round-the-clock dedicated support with guaranteed SLA response times." },
  { icon: "trending", title: "Scalable Solutions", desc: "Architecture designed to grow with your business from startup to enterprise scale." },
  { icon: "star", title: "Industry Expertise", desc: "10+ industry verticals served with domain-specific technology expertise." },
  { icon: "check", title: "Reliable Delivery", desc: "95% on-time delivery rate with transparent project tracking and agile execution." },
]

export const INDUSTRIES = [
  { icon: "building", label: "Education", color: "#3B82F6" },
  { icon: "heart", label: "Healthcare", color: "#10B981" },
  { icon: "layers", label: "Construction", color: "#F59E0B" },
  { icon: "trending", label: "Finance", color: "#06B6D4" },
  { icon: "globe", label: "Retail", color: "#8B5CF6" },
  { icon: "server", label: "Logistics", color: "#EF4444" },
  { icon: "briefcase", label: "Government", color: "#2563EB" },
  { icon: "users", label: "NGOs", color: "#F97316" },
]

export const SAAS_PRODUCTS = [
  { name: "BuilderSmart", initial: "BS", desc: "An end-to-end construction project management platform with real-time progress tracking, resource planning, and contractor coordination.", color: "#F59E0B" },
  { name: "Campus Connect AI", initial: "CC", desc: "A comprehensive educational ecosystem for schools and universities featuring LMS, fee management, and AI-powered student support.", color: "#3B82F6" },
  { name: "LingoBridge", initial: "LB", desc: "Enterprise-grade multilingual translation platform with API integrations, real-time translation, and document processing.", color: "#10B981" },
  { name: "RentalHub", initial: "RH", desc: "A full-stack equipment rental marketplace with multi-role dashboards for customers, owners, and platform administrators.", color: "#06B6D4" },
]

export const TESTIMONIALS = [
  { name: "Kwame Asante", role: "CEO, TechBridge Ghana", quote: "Prospixel delivered our enterprise ERP on time and within budget. The quality exceeded expectations — truly a world-class technology partner.", avatar: "KA" },
  { name: "Dr. Abena Mensah", role: "Director, AfriHealth Solutions", quote: "Their healthcare platform transformed our patient management system. Outstanding technical expertise and genuine commitment to our success.", avatar: "AM" },
  { name: "Samuel Osei", role: "CTO, LogiFlow Africa", quote: "The cloud migration they executed saved us 40% in infrastructure costs while improving system reliability to 99.97% uptime. Exceptional work.", avatar: "SO" },
]

// Comprehensive Pricing Plans
export const PRICING_PLANS = {
  // Web Development Plans
  Website: [
    { 
      name: "Starter", 
      price: 1500, 
      yearlyPrice: 1200, 
      features: [
        "5-page responsive website",
        "Mobile optimized design",
        "Basic SEO setup",
        "Contact form integration",
        "3 rounds of revisions",
        "Free SSL certificate",
        "1 month basic support"
      ], 
      highlight: false 
    },
    { 
      name: "Business", 
      price: 3500, 
      yearlyPrice: 2800, 
      features: [
        "15-page dynamic website",
        "CMS integration (WordPress/Next.js)",
        "Advanced SEO optimization",
        "Google Analytics setup",
        "E-commerce ready",
        "5 rounds of revisions",
        "3 months priority support",
        "Email marketing setup"
      ], 
      highlight: true 
    },
    { 
      name: "Enterprise", 
      price: 8000, 
      yearlyPrice: 6500, 
      features: [
        "Unlimited pages",
        "Custom CMS development",
        "Full SEO suite with tools",
        "API integrations",
        "Unlimited revisions",
        "6 months dedicated support",
        "Priority delivery (2 weeks)",
        "Performance optimization",
        "Security hardening"
      ], 
      highlight: false 
    },
  ],

  // Managed IT Services
  "Managed IT": [
    { 
      name: "Basic", 
      price: 499, 
      yearlyPrice: 399, 
      features: [
        "Up to 5 users",
        "Help desk support (9-5)",
        "Email & calendar monitoring",
        "Weekly performance reports",
        "Basic cybersecurity",
        "Business hours support",
        "Remote troubleshooting"
      ], 
      highlight: false 
    },
    { 
      name: "Professional", 
      price: 999, 
      yearlyPrice: 799, 
      features: [
        "Up to 25 users",
        "24/7 monitoring & support",
        "Network management",
        "Automatic security patches",
        "Daily backup reports",
        "99.9% SLA guarantee",
        "On-site support (monthly)",
        "Hardware procurement"
      ], 
      highlight: true 
    },
    { 
      name: "Enterprise", 
      price: 2499, 
      yearlyPrice: 1999, 
      features: [
        "Unlimited users",
        "Dedicated IT engineer",
        "Full infrastructure management",
        "SOC monitoring (24/7)",
        "Real-time dashboard",
        "4-hour SLA response",
        "On-site support (weekly)",
        "Compliance management",
        "Disaster recovery planning"
      ], 
      highlight: false 
    },
  ],

  // Web Hosting Plans
  Hosting: [
    { 
      name: "Starter", 
      price: 49, 
      yearlyPrice: 39, 
      features: [
        "5 GB SSD storage",
        "1 website hosted",
        "Free SSL certificate",
        "Daily automated backups",
        "99.9% uptime guarantee",
        "cPanel access",
        "Basic CDN",
        "24/7 server monitoring"
      ], 
      highlight: false 
    },
    { 
      name: "Business", 
      price: 99, 
      yearlyPrice: 79, 
      features: [
        "30 GB SSD storage",
        "10 websites hosted",
        "Free SSL + Premium CDN",
        "Daily backups with restore",
        "99.95% uptime guarantee",
        "Priority support",
        "Staging environment",
        "Free domain (1 year)",
        "Email hosting included"
      ], 
      highlight: true 
    },
    { 
      name: "Enterprise", 
      price: 249, 
      yearlyPrice: 199, 
      features: [
        "200 GB SSD storage",
        "Unlimited websites",
        "Dedicated IP address",
        "Real-time backups",
        "99.99% uptime guarantee",
        "24/7 managed support",
        "Advanced security (WAF)",
        "Load balancing",
        "Auto-scaling",
        "Dedicated server resources"
      ], 
      highlight: false 
    },
  ],

  // Cloud Services Plans
  "Cloud Services": [
    { 
      name: "Starter", 
      price: 299, 
      yearlyPrice: 239, 
      features: [
        "Basic cloud migration",
        "10 GB cloud storage",
        "Email hosting (5 users)",
        "Basic backup solution",
        "Standard support (9-5)",
        "Monthly performance review"
      ], 
      highlight: false 
    },
    { 
      name: "Professional", 
      price: 599, 
      yearlyPrice: 479, 
      features: [
        "Full cloud migration",
        "100 GB cloud storage",
        "Microsoft 365 / G Suite integration",
        "Automated backups",
        "24/7 support",
        "Disaster recovery plan",
        "Cloud security audit"
      ], 
      highlight: true 
    },
    { 
      name: "Enterprise", 
      price: 1499, 
      yearlyPrice: 1199, 
      features: [
        "Multi-cloud deployment",
        "1 TB cloud storage",
        "Hybrid cloud solution",
        "Real-time replication",
        "Dedicated cloud architect",
        "99.99% SLA guarantee",
        "Compliance (GDPR, ISO)",
        "Advanced security (SOC 2)"
      ], 
      highlight: false 
    },
  ],

  // Digital Marketing Plans
  "Digital Marketing": [
    { 
      name: "Starter", 
      price: 199, 
      yearlyPrice: 159, 
      features: [
        "SEO audit report",
        "Social media management (1 platform)",
        "Monthly performance report",
        "Basic keyword tracking",
        "Google My Business setup",
        "Email newsletter (monthly)"
      ], 
      highlight: false 
    },
    { 
      name: "Professional", 
      price: 499, 
      yearlyPrice: 399, 
      features: [
        "Full SEO optimization",
        "Social media management (3 platforms)",
        "Weekly performance reports",
        "Content marketing (4 posts/month)",
        "PPC campaign management",
        "Conversion rate optimization",
        "Competitor analysis"
      ], 
      highlight: true 
    },
    { 
      name: "Enterprise", 
      price: 999, 
      yearlyPrice: 799, 
      features: [
        "Advanced SEO strategy",
        "Social media management (all platforms)",
        "Real-time analytics dashboard",
        "Content marketing (10 posts/month)",
        "Multi-channel PPC management",
        "Marketing automation",
        "Brand reputation management",
        "Dedicated marketing strategist"
      ], 
      highlight: false 
    },
  ],

  // Cybersecurity Plans
  Cybersecurity: [
    { 
      name: "Basic", 
      price: 299, 
      yearlyPrice: 239, 
      features: [
        "Vulnerability scan (monthly)",
        "Basic firewall configuration",
        "Antivirus management",
        "Security awareness training",
        "Email security filtering",
        "Monthly security report"
      ], 
      highlight: false 
    },
    { 
      name: "Professional", 
      price: 699, 
      yearlyPrice: 559, 
      features: [
        "Penetration testing (quarterly)",
        "Advanced firewall & IDS/IPS",
        "24/7 security monitoring",
        "Incident response plan",
        "Compliance assistance (GDPR)",
        "Weekly security reports",
        "Data loss prevention"
      ], 
      highlight: true 
    },
    { 
      name: "Enterprise", 
      price: 1499, 
      yearlyPrice: 1199, 
      features: [
        "Penetration testing (monthly)",
        "SOC 2 Type II compliance",
        "Dedicated security analyst",
        "Threat hunting & intelligence",
        "Incident response team (24/7)",
        "Real-time security dashboard",
        "Security orchestration (SOAR)",
        "Full compliance management"
      ], 
      highlight: false 
    },
  ],

  // AI Solutions Plans
  "AI Solutions": [
    { 
      name: "Basic", 
      price: 399, 
      yearlyPrice: 319, 
      features: [
        "Custom AI chatbot",
        "Basic NLP processing",
        "1 Integration (CRM/website)",
        "1000 monthly API calls",
        "Email support",
        "Basic analytics dashboard"
      ], 
      highlight: false 
    },
    { 
      name: "Professional", 
      price: 999, 
      yearlyPrice: 799, 
      features: [
        "Advanced AI chatbot",
        "Multi-language support",
        "3 system integrations",
        "10,000 monthly API calls",
        "Priority support (24/7)",
        "Custom model training",
        "Advanced analytics & insights"
      ], 
      highlight: true 
    },
    { 
      name: "Enterprise", 
      price: 2499, 
      yearlyPrice: 1999, 
      features: [
        "Custom AI solution",
        "Full LLM integration",
        "Unlimited integrations",
        "100,000+ API calls/month",
        "Dedicated AI engineer",
        "Custom model development",
        "Real-time AI insights",
        "On-premise deployment option"
      ], 
      highlight: false 
    },
  ],
}

// Footer Links
export const FOOTER_SERVICES = SERVICES.slice(0, 6)
export const FOOTER_INDUSTRIES = INDUSTRIES.slice(0, 6)