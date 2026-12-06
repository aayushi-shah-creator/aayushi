import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  Linkedin,
  Layout,
  Users,
  Brain,
  Zap,
  LineChart,
  FileText,
  Bot,
  Layers,
  Phone,
} from "lucide-react";
import { Link as ScrollLink } from "react-scroll";
import { Navigation } from "@/components/Navigation";
import { SectionHeading } from "@/components/SectionHeading";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import certImage from "@assets/Airtribe_certificate_1775927712668.png";

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />

      {/* HERO SECTION */}
      <section
        id="hero"
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background -z-10" />
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/8 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-cyan-400/8 rounded-full blur-3xl -z-10" />

        <motion.div
          style={{ opacity, y }}
          className="container max-w-6xl mx-auto z-10"
        >
          <div className="grid md:grid-cols-[0.8fr_1.2fr] items-center gap-12 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex justify-center md:justify-start"
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-[2rem] bg-primary/20 blur-3xl scale-105" />
                <div className="relative rounded-[2rem] overflow-hidden border-4 border-background shadow-2xl rotate-[-2deg]">
                  <img
                    src={`${import.meta.env.BASE_URL}WhatsApp Image 2026-04-11 at 6.05.53 PM.jpeg`}
                    alt="Aayushi Shah"
                    className="w-64 h-80 md:w-72 md:h-[28rem] object-cover"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
              className="text-center md:text-left"
            >
              <h1 className="whitespace-nowrap text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight text-foreground mb-8">
                This is{" "}
                <span className="relative inline-block bg-gradient-to-r from-primary via-purple-500 to-cyan-400 bg-clip-text text-transparent pb-2">
                  Aayushi.
                  <span className="absolute -right-3 -top-2 text-xl text-primary/50 md:-right-5 md:-top-3 md:text-2xl">
                    ✦
                  </span>
                </span>
              </h1>

              <div className="relative max-w-2xl mt-2 mb-8 rounded-[2rem] bg-gradient-to-br from-primary/50 via-purple-400/30 to-cyan-400/50 p-[1px] shadow-[0_20px_60px_-20px_rgba(124,58,237,0.45)]">
                <div className="relative overflow-hidden rounded-[calc(2rem-1px)] border border-white/60 bg-white/70 p-6 md:p-8 text-left backdrop-blur-xl">
                  <div className="absolute -right-8 -top-10 font-serif text-[10rem] leading-none text-primary/10 select-none">
                    “
                  </div>
                  <p className="relative max-w-xl text-2xl md:text-3xl lg:text-4xl font-display font-semibold leading-[1.12] tracking-[-0.02em] text-foreground">
                    I turn real user problems into simple, thoughtful product experiences.
                  </p>
                </div>
              </div>

              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mt-8 max-w-2xl">
                With 4+ years in B2B SaaS and Conversational AI, I’ve built and
                scaled chatbot experiences across WhatsApp, Instagram, and Web —
                improving operational efficiency by ~40% and qualified leads by
                ~20%.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 relative bg-gradient-to-br from-secondary/60 via-secondary/30 to-background">
        <div className="container mx-auto px-6">
          <SectionHeading title="About Me" />

          <div className="grid md:grid-cols-12 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              className="md:col-span-5 relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Abstract decorative elements behind image */}
              <div className="absolute top-0 right-0 w-2/3 h-full bg-primary/5 rounded-2xl -z-10 translate-x-4 -translate-y-4" />
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-muted shadow-xl">
                {/*
                  Professional headshot in office setting
                  Descriptive comment for Unsplash fallback
                */}
                <img
                  src={`${import.meta.env.BASE_URL}WhatsApp Image 2026-04-11 at 6.05.53 PM.jpeg`}
                  alt="Aayushi Shah"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </motion.div>

            <div className="md:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <p className="text-muted-foreground leading-relaxed mb-4">
                  I’m an Growth Manager with 4+ years of experience
                  building B2B SaaS and conversational AI products across
                  platforms like WhatsApp, Instagram, and Web. I focus on deeply
                  understanding user problems and solving them through
                  structured discovery, thoughtful prioritization, and iterative
                  execution. In my current role, I’ve worked closely with
                  enterprise users to identify friction in support and lead
                  management journeys. By designing and scaling conversational
                  workflows, I improved operational efficiency by ~40% and
                  increased qualified leads by ~20%.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  I’m particularly interested in building products that operate
                  at scale and impact millions of users, where simple, intuitive
                  experiences solve meaningful problems.
                </p>

                <div className="grid grid-cols-2 gap-3 mt-8">
                  {[
                    { icon: <Users size={18} />, label: "Product Thinking" },
                    { icon: <Bot size={18} />, label: "AI & Automation" },
                    { icon: <Layout size={18} />, label: "Activation & Retention" },
                    { icon: <LineChart size={18} />, label: "User Journey Design" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 bg-background border border-border/60 rounded-xl px-4 py-3 shadow-sm hover:border-primary/30 hover:shadow-md transition-all">
                      <div className="p-1.5 bg-primary/10 rounded-lg text-primary">
                        {item.icon}
                      </div>
                      <span className="font-medium text-sm">{item.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT SECTION */}
      {/* <section id="impact" className="py-24">
        <div className="container mx-auto px-6">
          <SectionHeading title="Key Impact" subtitle="Measurable results delivered through strategic product initiatives." />

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: <LineChart className="w-8 h-8 text-primary" />,
                metric: "₹1Cr+",
                label: "ARR Impact",
                desc: "Led product initiatives that directly contributed to significant revenue growth within 18 months."
              },
              {
                icon: <Bot className="w-8 h-8 text-primary" />,
                metric: "30%",
                label: "Efficiency Gain",
                desc: "Implemented multi-channel AI chatbots reducing support tickets and automating workflows."
              },
              {
                icon: <Layout className="w-8 h-8 text-primary" />,
                metric: "2x",
                label: "Adoption Rate",
                desc: "Redesigned core user journeys resulting in doubled feature adoption for enterprise clients."
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card border border-border/50 p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 group"
              >
                <div className="mb-6 p-4 bg-primary/5 rounded-full w-fit group-hover:bg-primary/10 transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-4xl font-display font-bold text-foreground mb-2">{item.metric}</h3>
                <h4 className="text-lg font-medium text-primary mb-3">{item.label}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* CASE STUDIES */}
      <section id="work" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <SectionHeading
            title="Case Studies"
            subtitle="Deep dives into product challenges and solutions."
          />

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "Lenskart ",
                category: "Eyewear",
                desc: "This case study focuses on solving a deeper product problem: how to drive meaningful, non-transactional engagement between purchases and transform Lenskart from a commerce-led platform into a habit-forming eye-care ecosystem.",
                image: `${import.meta.env.BASE_URL}lenskart.jpeg`, // business meeting planning
                link: "https://www.notion.so/Capstone-Project-301c82a4ea908028ae3dd05e803051ef",
              },
              {
                title: "Blinkit",
                category: "Quick Commerce",
                desc: "This case study explores Blinkit’s opportunity to enter the premium HNI segment by introducing curated international food brands sourced from markets like Japan, the US, the UK, and Europe.",
                image: `${import.meta.env.BASE_URL}blinkit.png`, // business meeting planning
                link: "https://open-icon-aad.notion.site/Blinkit-s-Expansion-to-the-HNI-Segment-2a8c82a4ea90804094cdefa28506b902",
              },
              {
                title: "Zomato",
                category: "Quick Commerce",
                desc: "This case study focuses on optimizing the end-to-end food delivery journey—from restaurant discovery to order fulfillment—with the goal of improving user engagement and retention.",
                image: `${import.meta.env.BASE_URL}Zomato_logo.png`, // business meeting planning
                link: "https://open-icon-aad.notion.site/Analytics-and-Metrics-Zomato-2cac82a4ea9080878924fe2a5eba5b9c",
              },
              {
                title: "Uber",
                category: "Ride-Hailing / Mobility Services",
                desc: "This case study explores why a seemingly high-value feature struggles to gain traction. Using a first-principles approach, I break down the problem beyond surface-level assumptions to understand underlying user needs, behavioral barriers, and marketplace dynamics.",
                image: `${import.meta.env.BASE_URL}uber.webp`, // data dashboard screen
                link: "https://open-icon-aad.notion.site/Uber-Application-2a8c82a4ea908042b228d38943ee18ee",
              },

              {
                title: "Personalized Learning System",
                category: "EdTech",
                desc: "In this case study, I design a personalized learning recommendation system that aligns course discovery with individual user goals, skill levels, and interests—while balancing the needs of learners, instructors, and platform admins.",
                image: `${import.meta.env.BASE_URL}learn.jpg`, // business meeting planning
                link: "https://www.notion.so/Personalized-Learning-Recommendation-System-2d6c82a4ea90800e9d73e21cddd575ee",
              },
              {
                title: "X",
                category: "Social Media",
                desc: "In this case study, I identify growth opportunities by deeply analyzing the AARRR funnel (Acquisition, Activation, Retention, Revenue, Referral). The goal is to understand how users move through the platform, where they drop off, and what prevents them from becoming highly engaged, retained users.",
                image: `${import.meta.env.BASE_URL}x.jpeg`, // business meeting planning
                link: "https://www.notion.so/Twitter-2e3c82a4ea9080c0a32df94f13272333",
              },
            ].map((project, index) => (
              <motion.a
                key={index}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="group block bg-background rounded-2xl overflow-hidden border border-border/50 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-video overflow-hidden bg-muted relative">
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors z-10" />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-8">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold tracking-wider uppercase text-primary/80">
                      {project.category}
                    </span>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                  <h3 className="text-2xl font-display font-bold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground">{project.desc}</p>
                </div>
              </motion.a>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              variant="outline"
              size="lg"
              className="rounded-full group"
              asChild
            >
              <a
                href="https://open-icon-aad.notion.site/Case-Studies-Aayushi-Shah-2a3c82a4ea9080dcb124e8dc8fcb669a"
                target="_blank"
                rel="noopener noreferrer"
              >
                See All Case Studies{" "}
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* PROCESS / PLAYBOOK */}
      <section id="process" className="py-24 bg-gradient-to-b from-secondary/40 via-secondary/20 to-background">
        <div className="container mx-auto px-6">
          <SectionHeading
            title="My Playbook"
            subtitle="How I approach product development from zero to one and beyond."
          />

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Connecting line */}
              <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 hidden md:block" />

              {[
                {
                  title: "Discovery & Definition",
                  icon: <Brain size={20} />,
                  desc: "Conduct deep user research, problem validation, and market analysis using Jobs-to-Be-Done and first-principles thinking to uncover true user needs.",
                },
                {
                  title: "Prioritization",
                  icon: <Layers size={20} />,
                  desc: "Ruthless prioritization to ensure we're building the highest impact features first.",
                },
                {
                  title: "Execution & Collaboration",
                  icon: <Zap size={20} />,
                  desc: "Writing clear PRDs, working closely with engineering and design, and maintaining agile loops for rapid iteration.",
                },
                {
                  title: "Launch & Measure",
                  icon: <LineChart size={20} />,
                  desc: "Defining success metrics upfront. Post-launch analysis and continuous optimization based on data.",
                },
              ].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`flex flex-col md:flex-row gap-8 mb-12 relative ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}
                >
                  <div
                    className={`md:w-1/2 flex ${index % 2 === 1 ? "md:justify-start" : "md:justify-end"} justify-start`}
                  >
                    <div className="bg-background border border-border/60 p-6 rounded-2xl shadow-sm w-full md:max-w-sm hover:shadow-lg hover:border-primary/30 transition-all duration-300 relative z-10 group">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 bg-primary/10 rounded-lg text-primary group-hover:bg-primary/20 transition-colors">
                          {step.icon}
                        </div>
                        <h4 className="text-lg font-bold font-display">
                          {step.title}
                        </h4>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>

                  {/* Center Icon */}
                  <div className="absolute left-[20px] md:left-1/2 -translate-x-1/2 flex items-center justify-center w-10 h-10 rounded-full bg-background border-2 border-primary text-primary z-20 shadow-sm hidden md:flex">
                    {step.icon}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-white/100">
              Skills
            </h2>
            <div className="h-1 w-20 bg-white/20 mx-auto rounded-full" />
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "Product Discovery & Strategy",
                skills: [
                  "Problem Framing",
                  "User Research",
                  "User Interviews",
                  "Persona Building",
                  "Jobs To Be Done (JTBD)",
                  "Market Research",
                  "Competitive Analysis",
                ],
              },
              {
                title: "Product Delivery & Execution",
                skills: [
                  "PRD Writing",
                  "Feature Scoping",
                  "Agile",
                  "Stakeholder Alignment",
                  "Cross-functional Collaboration",
                ],
              },
              {
                title: "Data & Analytics",
                skills: [
                  "Funnel Analysis",
                  "Cohort Analysis",
                  "A/B Testing",
                  "Metrics & KPIs",
                  "SQL",
                  "Excel",
                  "Google Sheets",
                  "Product Analytics",
                  "Google Analytics",
                ],
              },
              {
                title: "Growth & Monetisation",
                skills: ["Activation & Retention", "Engagement Metrics"],
              },
              {
                title: "UX & Design Collaboration",
                skills: [
                  "UX Principles",
                  "Wireframing",
                  "Design Reviews",
                  "Figma",
                  "User Flows",
                ],
              },
              {
                title: "Technical",
                skills: [
                  "API",
                  "API-based Products",
                  "Platform Products",
                  "Technical Requirements",
                  "Software Development Lifecycle (SDLC)",
                  "Working with Engineering Teams",
                  "HTML/CSS/JS",
                  "Python Basics",
                  "React",
                  "Liquid Javascript",
                ],
              },
              {
                title: "Business & Stakeholder Skills",
                skills: [
                  "Business Case Development",
                  "Stakeholder Management",
                  "Communication",
                  "Decision-making",
                  "Prioritisation Frameworks (RICE, MoSCoW)",
                ],
              },
              {
                title: "Tools",
                skills: [
                  "Jira",
                  "Confluence",
                  "Notion",
                  "Figma",
                  "Miro",
                  "Postman",
                  "ClickUp",
                  "Excel",
                  "SQL",
                  "Product Analytics Tools",
                  "All AI Tools",
                ],
              },
            ].map((category, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10"
              >
                <h3 className="font-bold text-lg mb-4 text-white/90">
                  {category.title}
                </h3>
                <ul className="space-y-2">
                  {category.skills.map((skill, sIdx) => (
                    <li
                      key={sIdx}
                      className="text-sm text-white/70 flex items-center gap-2"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS SECTION */}
      <section id="certifications" className="py-24 bg-gradient-to-br from-primary/5 via-secondary/20 to-background">
        <div className="container mx-auto px-6 max-w-4xl">
          <SectionHeading
            title="Certifications"
            subtitle="Credentials and courses that have shaped my product thinking."
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="rounded-2xl overflow-hidden max-w-2xl w-full shadow-2xl shadow-primary/10 border border-primary/10">
              <img
                src={certImage}
                alt="Airtribe Certificate of Completion – AI-First Product Management"
                className="w-full h-auto object-contain"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 bg-gradient-to-b from-secondary/40 to-background">
        <div className="container mx-auto px-6 max-w-4xl">
          <SectionHeading
            title="Get in Touch"
            subtitle="Interested in working together or discussing product? Drop me a line."
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-lg mx-auto"
          >
            <div className="bg-background p-10 rounded-2xl border border-border/60 shadow-lg shadow-primary/5">
              <div className="space-y-6">
                <a
                  href="mailto:aayushi.shah.2802@gmail.com"
                  className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group"
                >
                  <div className="p-3 bg-background rounded-full border border-border group-hover:border-primary/50 transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span>aayushi.shah.2802@gmail.com</span>
                </a>
                <a
                  href="tel:+919510816112"
                  className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group"
                >
                  <div className="p-3 bg-background rounded-full border border-border group-hover:border-primary/50 transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <span>+91 95108 16112</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/aayushi-shah-feb/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group"
                >
                  <div className="p-3 bg-background rounded-full border border-border group-hover:border-primary/50 transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <span>LinkedIn</span>
                </a>
                {/* <a
                  href="https://drive.google.com/file/d/1GBTJ4Tu_5G95tpj7vbAZR79sfgEIcqBw/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group"
                >
                  <div className="p-3 bg-background rounded-full border border-border group-hover:border-primary/50 transition-colors">
                    <FileText className="w-5 h-5" />
                  </div>
                  <span>Download Resume</span>
                </a> */}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
/*
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  Linkedin,
  Layout,
  Users,
  Brain,
  Zap,
  LineChart,
  FileText,
  Bot,
  Layers,
  Phone,
} from "lucide-react";
import { Link as ScrollLink } from "react-scroll";
import { Navigation } from "@/components/Navigation";
import { SectionHeading } from "@/components/SectionHeading";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import certImage from "@assets/Airtribe_certificate_1775927712668.png";

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />

      {/* HERO SECTION * /}
      <section
        id="hero"
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background -z-10" />
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/8 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-cyan-400/8 rounded-full blur-3xl -z-10" />

        <motion.div
          style={{ opacity, y }}
          className="container max-w-5xl mx-auto text-center z-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight mb-6 pb-2 bg-gradient-to-r from-primary via-purple-400 to-cyan-400 bg-clip-text text-transparent"
            >
              Aayushi Shah
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="text-xl md:text-2xl text-muted-foreground font-light mb-8 max-w-3xl mx-auto leading-relaxed"
            >
              Aspiring Product Manager specialized in{" "}
              <span className="text-primary font-medium">B2B SaaS</span>
              <br className="hidden md:block" />
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
            >
              <ScrollLink
                to="work"
                smooth={true}
                duration={500}
                offset={-80}
              ></ScrollLink>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator * /}
      </section>

      {/* ABOUT SECTION * /}
      <section id="about" className="py-24 relative bg-gradient-to-br from-secondary/60 via-secondary/30 to-background">
        <div className="container mx-auto px-6">
          <SectionHeading title="About Me" />

          <div className="grid md:grid-cols-12 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              className="md:col-span-5 relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Abstract decorative elements behind image * /}
              <div className="absolute top-0 right-0 w-2/3 h-full bg-primary/5 rounded-2xl -z-10 translate-x-4 -translate-y-4" />
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-muted shadow-xl">
                {/*
                  Professional headshot in office setting
                  Descriptive comment for Unsplash fallback
                * /
                <img
                  src="/WhatsApp Image 2026-04-11 at 6.05.53 PM.jpeg"
                  alt="Aayushi Shah"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </motion.div>

            <div className="md:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <p className="text-muted-foreground leading-relaxed mb-4">
                  I’m an Aspiring Product Manager with 4+ years of experience
                  building B2B SaaS and conversational AI products across
                  platforms like WhatsApp, Instagram, and Web. I focus on deeply
                  understanding user problems and solving them through
                  structured discovery, thoughtful prioritization, and iterative
                  execution. In my current role, I’ve worked closely with
                  enterprise users to identify friction in support and lead
                  management journeys. By designing and scaling conversational
                  workflows, I improved operational efficiency by ~40% and
                  increased qualified leads by ~20%.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  I’m particularly interested in building products that operate
                  at scale and impact millions of users, where simple, intuitive
                  experiences solve meaningful problems.
                </p>

                <div className="grid grid-cols-2 gap-3 mt-8">
                  {[
                    { icon: <Users size={18} />, label: "Product Thinking" },
                    { icon: <Bot size={18} />, label: "AI & Automation" },
                    { icon: <Layout size={18} />, label: "Activation & Retention" },
                    { icon: <LineChart size={18} />, label: "User Journey Design" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 bg-background border border-border/60 rounded-xl px-4 py-3 shadow-sm hover:border-primary/30 hover:shadow-md transition-all">
                      <div className="p-1.5 bg-primary/10 rounded-lg text-primary">
                        {item.icon}
                      </div>
                      <span className="font-medium text-sm">{item.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT SECTION * /}
      {/* <section id="impact" className="py-24">
        <div className="container mx-auto px-6">
          <SectionHeading title="Key Impact" subtitle="Measurable results delivered through strategic product initiatives." />

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: <LineChart className="w-8 h-8 text-primary" />,
                metric: "₹1Cr+",
                label: "ARR Impact",
                desc: "Led product initiatives that directly contributed to significant revenue growth within 18 months."
              },
              {
                icon: <Bot className="w-8 h-8 text-primary" />,
                metric: "30%",
                label: "Efficiency Gain",
                desc: "Implemented multi-channel AI chatbots reducing support tickets and automating workflows."
              },
              {
                icon: <Layout className="w-8 h-8 text-primary" />,
                metric: "2x",
                label: "Adoption Rate",
                desc: "Redesigned core user journeys resulting in doubled feature adoption for enterprise clients."
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card border border-border/50 p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 group"
              >
                <div className="mb-6 p-4 bg-primary/5 rounded-full w-fit group-hover:bg-primary/10 transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-4xl font-display font-bold text-foreground mb-2">{item.metric}</h3>
                <h4 className="text-lg font-medium text-primary mb-3">{item.label}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section> * /

      {/* CASE STUDIES * /}
      <section id="work" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <SectionHeading
            title="Case Studies"
            subtitle="Deep dives into product challenges and solutions."
          />

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "Lenskart ",
                category: "Eyewear",
                desc: "This case study focuses on solving a deeper product problem: how to drive meaningful, non-transactional engagement between purchases and transform Lenskart from a commerce-led platform into a habit-forming eye-care ecosystem.",
                image: "/lenskart.jpeg", // business meeting planning
                link: "https://www.notion.so/Capstone-Project-301c82a4ea908028ae3dd05e803051ef",
              },
              {
                title: "Blinkit",
                category: "Quick Commerce",
                desc: "This case study explores Blinkit’s opportunity to enter the premium HNI segment by introducing curated international food brands sourced from markets like Japan, the US, the UK, and Europe.",
                image: "/blinkit.png", // business meeting planning
                link: "https://open-icon-aad.notion.site/Blinkit-s-Expansion-to-the-HNI-Segment-2a8c82a4ea90804094cdefa28506b902",
              },
              {
                title: "Zomato",
                category: "Quick Commerce",
                desc: "This case study focuses on optimizing the end-to-end food delivery journey—from restaurant discovery to order fulfillment—with the goal of improving user engagement and retention.",
                image: "/Zomato_logo.png", // business meeting planning
                link: "https://open-icon-aad.notion.site/Analytics-and-Metrics-Zomato-2cac82a4ea9080878924fe2a5eba5b9c",
              },
              {
                title: "Uber",
                category: "Ride-Hailing / Mobility Services",
                desc: "This case study explores why a seemingly high-value feature struggles to gain traction. Using a first-principles approach, I break down the problem beyond surface-level assumptions to understand underlying user needs, behavioral barriers, and marketplace dynamics.",
                image: "/uber.webp", // data dashboard screen
                link: "https://open-icon-aad.notion.site/Uber-Application-2a8c82a4ea908042b228d38943ee18ee",
              },

              {
                title: "Personalized Learning System",
                category: "EdTech",
                desc: "In this case study, I design a personalized learning recommendation system that aligns course discovery with individual user goals, skill levels, and interests—while balancing the needs of learners, instructors, and platform admins.",
                image: "/learn.jpg", // business meeting planning
                link: "https://www.notion.so/Personalized-Learning-Recommendation-System-2d6c82a4ea90800e9d73e21cddd575ee",
              },
              {
                title: "X",
                category: "Social Media",
                desc: "In this case study, I identify growth opportunities by deeply analyzing the AARRR funnel (Acquisition, Activation, Retention, Revenue, Referral). The goal is to understand how users move through the platform, where they drop off, and what prevents them from becoming highly engaged, retained users.",
                image: "/x.jpeg", // business meeting planning
                link: "https://www.notion.so/Twitter-2e3c82a4ea9080c0a32df94f13272333",
              },
            ].map((project, index) => (
              <motion.a
                key={index}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="group block bg-background rounded-2xl overflow-hidden border border-border/50 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-video overflow-hidden bg-muted relative">
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors z-10" />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-8">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold tracking-wider uppercase text-primary/80">
                      {project.category}
                    </span>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                  <h3 className="text-2xl font-display font-bold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground">{project.desc}</p>
                </div>
              </motion.a>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              variant="outline"
              size="lg"
              className="rounded-full group"
              asChild
            >
              <a
                href="https://open-icon-aad.notion.site/Case-Studies-Aayushi-Shah-2a3c82a4ea9080dcb124e8dc8fcb669a"
                target="_blank"
                rel="noopener noreferrer"
              >
                See All Case Studies{" "}
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* PROCESS / PLAYBOOK * /}
      <section id="process" className="py-24 bg-gradient-to-b from-secondary/40 via-secondary/20 to-background">
        <div className="container mx-auto px-6">
          <SectionHeading
            title="My Playbook"
            subtitle="How I approach product development from zero to one and beyond."
          />

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Connecting line * /}
              <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 hidden md:block" />

              {[
                {
                  title: "Discovery & Definition",
                  icon: <Brain size={20} />,
                  desc: "Conduct deep user research, problem validation, and market analysis using Jobs-to-Be-Done and first-principles thinking to uncover true user needs.",
                },
                {
                  title: "Prioritization",
                  icon: <Layers size={20} />,
                  desc: "Ruthless prioritization to ensure we're building the highest impact features first.",
                },
                {
                  title: "Execution & Collaboration",
                  icon: <Zap size={20} />,
                  desc: "Writing clear PRDs, working closely with engineering and design, and maintaining agile loops for rapid iteration.",
                },
                {
                  title: "Launch & Measure",
                  icon: <LineChart size={20} />,
                  desc: "Defining success metrics upfront. Post-launch analysis and continuous optimization based on data.",
                },
              ].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`flex flex-col md:flex-row gap-8 mb-12 relative ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}
                >
                  <div
                    className={`md:w-1/2 flex ${index % 2 === 1 ? "md:justify-start" : "md:justify-end"} justify-start`}
                  >
                    <div className="bg-background border border-border/60 p-6 rounded-2xl shadow-sm w-full md:max-w-sm hover:shadow-lg hover:border-primary/30 transition-all duration-300 relative z-10 group">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 bg-primary/10 rounded-lg text-primary group-hover:bg-primary/20 transition-colors">
                          {step.icon}
                        </div>
                        <h4 className="text-lg font-bold font-display">
                          {step.title}
                        </h4>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>

                  {/* Center Icon * /}
                  <div className="absolute left-[20px] md:left-1/2 -translate-x-1/2 flex items-center justify-center w-10 h-10 rounded-full bg-background border-2 border-primary text-primary z-20 shadow-sm hidden md:flex">
                    {step.icon}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS * /}
      <section id="skills" className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-white/100">
              Skills
            </h2>
            <div className="h-1 w-20 bg-white/20 mx-auto rounded-full" />
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "Product Discovery & Strategy",
                skills: [
                  "Problem Framing",
                  "User Research",
                  "User Interviews",
                  "Persona Building",
                  "Jobs To Be Done (JTBD)",
                  "Market Research",
                  "Competitive Analysis",
                ],
              },
              {
                title: "Product Delivery & Execution",
                skills: [
                  "PRD Writing",
                  "Feature Scoping",
                  "Agile",
                  "Stakeholder Alignment",
                  "Cross-functional Collaboration",
                ],
              },
              {
                title: "Data & Analytics",
                skills: [
                  "Funnel Analysis",
                  "Cohort Analysis",
                  "A/B Testing",
                  "Metrics & KPIs",
                  "SQL",
                  "Excel",
                  "Google Sheets",
                  "Product Analytics",
                  "Google Analytics",
                ],
              },
              {
                title: "Growth & Monetisation",
                skills: ["Activation & Retention", "Engagement Metrics"],
              },
              {
                title: "UX & Design Collaboration",
                skills: [
                  "UX Principles",
                  "Wireframing",
                  "Design Reviews",
                  "Figma",
                  "User Flows",
                ],
              },
              {
                title: "Technical",
                skills: [
                  "API",
                  "API-based Products",
                  "Platform Products",
                  "Technical Requirements",
                  "Software Development Lifecycle (SDLC)",
                  "Working with Engineering Teams",
                  "HTML/CSS/JS",
                  "Python Basics",
                  "React",
                  "Liquid Javascript",
                ],
              },
              {
                title: "Business & Stakeholder Skills",
                skills: [
                  "Business Case Development",
                  "Stakeholder Management",
                  "Communication",
                  "Decision-making",
                  "Prioritisation Frameworks (RICE, MoSCoW)",
                ],
              },
              {
                title: "Tools",
                skills: [
                  "Jira",
                  "Confluence",
                  "Notion",
                  "Figma",
                  "Miro",
                  "Postman",
                  "ClickUp",
                  "Excel",
                  "SQL",
                  "Product Analytics Tools",
                  "All AI Tools",
                ],
              },
            ].map((category, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10"
              >
                <h3 className="font-bold text-lg mb-4 text-white/90">
                  {category.title}
                </h3>
                <ul className="space-y-2">
                  {category.skills.map((skill, sIdx) => (
                    <li
                      key={sIdx}
                      className="text-sm text-white/70 flex items-center gap-2"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS SECTION * /}
      <section id="certifications" className="py-24 bg-gradient-to-br from-primary/5 via-secondary/20 to-background">
        <div className="container mx-auto px-6 max-w-4xl">
          <SectionHeading
            title="Certifications"
            subtitle="Credentials and courses that have shaped my product thinking."
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="rounded-2xl overflow-hidden max-w-2xl w-full shadow-2xl shadow-primary/10 border border-primary/10">
              <img
                src={certImage}
                alt="Airtribe Certificate of Completion – AI-First Product Management"
                className="w-full h-auto object-contain"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* CONTACT SECTION * /}
      <section id="contact" className="py-24 bg-gradient-to-b from-secondary/40 to-background">
        <div className="container mx-auto px-6 max-w-4xl">
          <SectionHeading
            title="Get in Touch"
            subtitle="Interested in working together or discussing product? Drop me a line."
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-lg mx-auto"
          >
            <div className="bg-background p-10 rounded-2xl border border-border/60 shadow-lg shadow-primary/5">
              <div className="space-y-6">
                <a
                  href="mailto:aayushi.shah.2802@gmail.com"
                  className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group"
                >
                  <div className="p-3 bg-background rounded-full border border-border group-hover:border-primary/50 transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span>aayushi.shah.2802@gmail.com</span>
                </a>
                <a
                  href="tel:+919510816112"
                  className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group"
                >
                  <div className="p-3 bg-background rounded-full border border-border group-hover:border-primary/50 transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <span>+91 95108 16112</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/aayushi-shah-feb/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group"
                >
                  <div className="p-3 bg-background rounded-full border border-border group-hover:border-primary/50 transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://drive.google.com/file/d/1GBTJ4Tu_5G95tpj7vbAZR79sfgEIcqBw/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group"
                >
                  <div className="p-3 bg-background rounded-full border border-border group-hover:border-primary/50 transition-colors">
                    <FileText className="w-5 h-5" />
                  </div>
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
} */
