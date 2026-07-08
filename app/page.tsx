import Link from "next/link"
import {
  ArrowRight,
  CalendarDays,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Sparkles,
  SquareTerminal,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { ContactForm } from "@/components/contact-form"
import { CreativeHero } from "@/components/creative-hero"
import { FloatingNav } from "@/components/floating-nav"
import { Marquee } from "@/components/magicui/marquee"
import { MouseFollower } from "@/components/mouse-follower"
import { ScrollProgress } from "@/components/scroll-progress"

type Highlight = {
  label: string
  value: string
}

type Skill = {
  name: string
  level: number
  category: string
}

type Experience = {
  company: string
  role: string
  location: string
  date: string
  summary: string
}

type Education = {
  school: string
  degree: string
  location: string
  date: string
  grade: string
  summary: string
}

type ProjectLink = {
  label: string
  href: string
  external?: boolean
}

type Project = {
  title: string
  focus: string
  summary: string
  tags: string[]
  links: ProjectLink[]
}

const highlights: Highlight[] = [
  { label: "Current role", value: "AI R&D Engineer" },
  { label: "Core domain", value: "Real-time CV systems" },
  { label: "Specialty", value: "Multimodal AI Systems" },
  { label: "Delivery style", value: "Research to production" },
]

const skills: Skill[] = [
  { name: "Python", level: 100, category: "Engineering" },
  { name: "Computer Vision", level: 98, category: "Core ML" },
  { name: "YOLO", level: 95, category: "Detection" },
  { name: "OpenCV", level: 95, category: "Vision" },
  { name: "PyTorch", level: 90, category: "Deep Learning" },
  { name: "Keras", level: 90, category: "Deep Learning" },
  { name: "scikit-learn", level: 90, category: "ML" },
  { name: "GroundedSAM", level: 88, category: "Applied AI" },
  { name: "VLMs", level: 86, category: "Multimodal AI" },
  { name: "ONNX", level: 84, category: "Deployment" },
  { name: "Django REST", level: 84, category: "Backend" },
  { name: "Flask", level: 84, category: "Backend" },
  { name: "MongoDB", level: 80, category: "Database" },
  { name: "GraphRAG", level: 78, category: "LLM Systems" },
  { name: "OCR", level: 78, category: "Vision" },
  { name: "GitHub Actions", level: 76, category: "CI" },
]

const firstSkillRow = skills.slice(0, 8)
const secondSkillRow = skills.slice(8)

const experiences: Experience[] = [
  {
    company: "BluB0X Security",
    role: "AI Research and Development Engineer",
    location: "Andover, MA",
    date: "July 2024 - Present",
    summary:
      "Building real-world vision intelligence systems for security and facility operations. The work combines YOLO, GroundedSAM, OCR, homography, heatmaps, and LLM workflows to turn camera data into useful spatial insights.",
  },
  {
    company: "Visual Attention Laboratory, UMass Boston",
    role: "Research Assistant",
    location: "Boston, MA",
    date: "May 2023 - May 2024",
    summary:
      "Worked on facial recognition and visual attention research with a focus on model reliability, image quality, and deployment readiness. This included CNN and MobileNet-based models, ONNX conversion, and automatic annotation workflows.",
  },
  {
    company: "Atsign Inc.",
    role: "Software Engineer Intern",
    location: "Remote",
    date: "May 2023 - Jul 2023",
    summary:
      "Helped improve the Python developer experience for atProtocol applications by contributing SDK functionality, tests, compatibility checks, examples, and documentation.",
  },
  {
    company: "GlobalVox",
    role: "Associate Software Engineer",
    location: "Ahmedabad, India",
    date: "Jul 2020 - Jun 2022",
    summary:
      "Built computer vision and backend systems across facial identification, emotion recognition, number plate detection, and enterprise platforms. This role shaped the foundation for combining ML models with scalable APIs.",
  },
  {
    company: "GlobalVox",
    role: "Artificial Intelligence Intern",
    location: "Ahmedabad, India",
    date: "Jan 2020 - Jul 2020",
    summary:
      "Started with practical applied ML and computer vision work using Python, scikit-learn, Pandas, NumPy, and image-based model experiments before moving into a full-time engineering role.",
  },
]

const education: Education[] = [
  {
    school: "UMass Boston",
    degree: "Master's degree, Computer Science",
    location: "Boston, MA",
    date: "Sep 2022 - May 2024",
    grade: "4.0/4.0",
    summary:
      "Specialized in computer vision, neural networks, machine learning, algorithms, and compilers with applied work in facial recognition and object detection.",
  },
  {
    school: "Gujarat University",
    degree: "MSc, Artificial Intelligence",
    location: "Ahmedabad, India",
    date: "2018 - 2020",
    grade: "4.0/4.0",
    summary:
      "Built a foundation in machine learning, deep learning, advanced Python, image-based tasks, model training, evaluation, and optimization.",
  },
  {
    school: "AES Institute of Computer Studies",
    degree: "BCA, Computer Programming",
    location: "Ahmedabad, India",
    date: "2015 - 2018",
    grade: "3.97/4.0",
    summary:
      "Studied data structures and algorithms, object-oriented programming, software development, and database management systems.",
  },
]

const projects: Project[] = [
  {
    title: "Person Re-Identification",
    focus: "Computer Vision",
    summary:
      "A research project focused on matching people across different cameras and viewpoints in surveillance settings. The challenge is handling lighting changes, camera angles, occlusion, and other real-world variation.",
    tags: ["Surveillance", "Matching", "Research"],
    links: [{ label: "See Presentation", href: "/assets/person-reid.pdf", external: false }],
  },
  {
    title: "Banana Classification",
    focus: "Image Classification",
    summary:
      "Detects and classifies bananas as naturally or artificially ripened using data collected from markets and farms. Built to show practical computer vision applied to a focused real-world problem.",
    tags: ["OpenCV", "Classification", "CV"],
    links: [
      { label: "See Presentation", href: "/assets/banana.pdf", external: false },
      {
        label: "Source Code",
        href: "https://github.com/shahumang19/banana-classification",
        external: true,
      },
    ],
  },
  {
    title: "Initial Centroids for K-Means",
    focus: "Research",
    summary:
      "A research effort aimed at improving K-Means clustering by choosing better initial cluster centers and estimating the number of clusters more effectively.",
    tags: ["Clustering", "Optimization", "Research"],
    links: [
      { label: "See Report", href: "/assets/InitialClusters.pdf", external: false },
      {
        label: "Source Code",
        href: "https://github.com/shahumang19/initial-centroids-kmeans-clusters",
        external: true,
      },
    ],
  },
  {
    title: "Government Prosecutors' Portal",
    focus: "Full-Stack",
    summary:
      "A portal for public prosecutors to manage cases, calendars, case studies, notifications, and elections, with an admin panel and forum features for collaboration.",
    tags: ["Portal", "Admin", "Forum"],
    links: [
      { label: "See Presentation", href: "/assets/lawyer.pdf", external: false },
      {
        label: "Source Code",
        href: "https://github.com/shahumang19/prosecutor-portal",
        external: true,
      },
    ],
  },
  {
    title: "Notes Management System",
    focus: "Productivity",
    summary:
      "A Google Keep-style note app with reminders, doodles, file attachments, sharing, and email reminders, backed by MySQL for storage and retrieval.",
    tags: ["Notes", "Reminder", "Sharing"],
    links: [
      { label: "See Presentation", href: "/assets/notes.pdf", external: false },
      {
        label: "Source Code",
        href: "https://github.com/shahumang19/notes_management",
        external: true,
      },
    ],
  },
  {
    title: "File Transfer Tool",
    focus: "Systems",
    summary:
      "A desktop file-sharing tool that transfers files over UDP and HTTPS without requiring internet access or a flash drive.",
    tags: ["UDP", "HTTPS", "Offline"],
    links: [
      { label: "See Presentation", href: "/assets/transfer.pdf", external: false },
      {
        label: "Source Code",
        href: "https://github.com/shahumang19/file-transfer",
        external: true,
      },
    ],
  },
]

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/shahumang19",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shahumang19",
    icon: Linkedin,
  },
  {
    label: "Email",
    href: "mailto:shahumang19@gmail.com",
    icon: Mail,
  },
]

export default function Portfolio() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-b from-slate-950 via-[#0f172a] to-slate-900 text-white">
      <MouseFollower />
      <ScrollProgress />
      <FloatingNav />

      <main className="relative">
        <section className="relative overflow-hidden pt-32 pb-24 sm:pt-36">
          <div className="absolute inset-0">
            <div className="absolute left-10 top-16 h-72 w-72 rounded-full bg-phthalo-600/20 blur-3xl animate-blob" />
            <div className="absolute right-10 top-32 h-72 w-72 rounded-full bg-phthalo-500/20 blur-3xl animate-blob animation-delay-2000" />
            <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-phthalo-700/20 blur-3xl animate-blob animation-delay-4000" />
          </div>

          <div className="container relative z-10 px-4 sm:px-6">
            <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-900/50 bg-slate-950/70 px-4 py-2 text-sm text-slate-300 backdrop-blur-sm">
                  <Sparkles className="h-4 w-4 text-phthalo-300" />
                  Computer Vision Engineer
                </div>

                <div className="space-y-5">
                  <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
                    Umang Shah
                  </h1>
                  <p className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                    I build intelligent computer vision systems that move from research to real-world deployment, with deep learning, VLMs, and real-time CV pipelines.
                  </p>
                </div>

                <div className="flex flex-wrap gap-4">
                  <Button asChild className="bg-gradient-to-r from-phthalo-600 to-phthalo-800 border-0 hover:from-phthalo-500 hover:to-phthalo-700">
                    <Link href="#projects">
                      View Projects
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="border-blue-900/60 bg-slate-950/40 text-slate-200 hover:border-phthalo-500 hover:text-white"
                  >
                    <Link href="/resume.pdf" target="_blank" rel="noreferrer">
                      Download Resume
                      <Download className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="ghost" className="text-slate-300 hover:bg-slate-900 hover:text-white">
                    <Link href="#contact">Contact Me</Link>
                  </Button>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {socialLinks.map((link) => (
                    <Button
                      key={link.label}
                      asChild
                      variant="ghost"
                      size="icon"
                      className="rounded-full border border-blue-900/40 bg-slate-950/60 text-slate-300 hover:border-phthalo-500/50 hover:bg-slate-900 hover:text-white"
                    >
                      <Link
                        href={link.href}
                        target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                        rel={link.href.startsWith("mailto:") ? undefined : "noreferrer"}
                        aria-label={link.label}
                      >
                        <link.icon className="h-5 w-5" />
                      </Link>
                    </Button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  {highlights.map((highlight) => (
                    <div
                      key={highlight.label}
                      className="rounded-2xl border border-blue-900/40 bg-slate-950/60 p-4 backdrop-blur-sm"
                    >
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                        {highlight.label}
                      </p>
                      <p className="mt-2 text-sm font-medium text-white">{highlight.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-r from-phthalo-500/20 to-phthalo-700/20 blur-3xl" />
                <div className="relative rounded-[2rem] border-0 bg-transparent p-0 shadow-none backdrop-blur-0">
                  <CreativeHero />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="py-20 sm:py-24">
          <div className="container px-4 sm:px-6">
            <SectionHeading
              eyebrow="About"
              title="Research mindset, engineering execution"
              description="I build computer vision systems that turn research ideas into deployable AI products."
            />

            <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="flex flex-col gap-6 lg:min-h-[560px]">
                <div className="flex-1 rounded-3xl border border-blue-900/40 bg-slate-950/60 p-6 shadow-xl backdrop-blur-sm sm:p-8">
                  <p className="text-base leading-8 text-slate-300 sm:text-lg">
                    I am a Computer Vision Engineer focused on production AI pipelines, deep learning, multimodal models, and modern vision frameworks. My work connects model accuracy, system performance, and practical business impact.
                  </p>
                  <p className="mt-4 text-base leading-8 text-slate-300 sm:text-lg">
                    My current work involves YOLO-based detection, homography-driven camera alignment, GroundedSAM, OCR, vision language models, heatmaps, ROI automation, background synthesis, and scene-level LLM summaries for spatial intelligence and security monitoring.
                  </p>
                  <p className="mt-4 text-base leading-8 text-slate-300 sm:text-lg">
                    I also bring applied research experience in facial recognition, visual attention, CNN and MobileNet models, ONNX deployment, and large-scale identity systems. I enjoy translating complex vision problems into scalable AI systems that deliver measurable results.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    { label: "Primary stack", value: "Python, PyTorch, OpenCV" },
                    { label: "Model work", value: "YOLO, GroundedSAM, ONNX" },
                    { label: "AI systems", value: "VLMs, GraphRAG, OCR" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-blue-900/40 bg-slate-950/55 p-4"
                    >
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{item.label}</p>
                      <p className="mt-2 text-sm font-medium text-white">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative min-h-[520px] overflow-hidden rounded-3xl border border-blue-900/40 bg-slate-950/60 shadow-2xl lg:h-full lg:min-h-[560px]">
                <img
                  src="/umang-about.jpg"
                  alt="Umang Shah portrait"
                  className="absolute inset-0 h-full w-full object-cover object-[58%_50%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="grid gap-3">
                    <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4 backdrop-blur-sm">
                      <div className="flex items-center gap-2 text-sm text-slate-300">
                        <CalendarDays className="h-4 w-4 text-phthalo-300" />
                        Current focus
                      </div>
                      <p className="mt-2 text-sm font-medium text-white">Computer vision, ML systems, and applied AI</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="py-20 sm:py-24">
          <div className="container px-4 sm:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center rounded-full border border-white/10 bg-white/10 px-3 py-1 text-sm font-medium text-slate-300 backdrop-blur-sm">
                Technologies I work with
              </div>
              <h2 className="mt-4 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
                My Skills
              </h2>
              <div className="mx-auto mt-6 h-1.5 w-24 rounded-full bg-gradient-to-r from-phthalo-600 to-phthalo-800" />
              <p className="mt-6 text-base leading-8 text-slate-400 sm:text-lg">
                A practical mix of computer vision, deep learning, backend engineering, and deployment tools used to build production AI systems.
              </p>
            </div>

            <div className="relative mt-14 hidden overflow-hidden md:block">
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-slate-950 to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-slate-950 to-transparent" />
              <div className="space-y-4">
                <Marquee pauseOnHover repeat={4} className="[--duration:28s]">
                  {firstSkillRow.map((skill) => (
                    <SkillProgressCard key={skill.name} skill={skill} />
                  ))}
                </Marquee>
                <Marquee pauseOnHover reverse repeat={4} className="[--duration:32s]">
                  {secondSkillRow.map((skill) => (
                    <SkillProgressCard key={skill.name} skill={skill} />
                  ))}
                </Marquee>
              </div>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 md:hidden">
              {skills.map((skill) => (
                <SkillProgressCard key={skill.name} skill={skill} />
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="py-20 sm:py-24">
          <div className="container px-4 sm:px-6">
            <SectionHeading
              eyebrow="Experience"
              title="Experience across research and production"
              description="A concise view of the roles behind my computer vision, applied ML, and software engineering work."
            />

            <div className="mt-12 space-y-4">
              {experiences.map((experience) => (
                <article
                  key={`${experience.company}-${experience.date}`}
                  className="rounded-3xl border border-blue-900/40 bg-slate-950/60 p-6 shadow-xl backdrop-blur-sm sm:p-7"
                >
                  <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-phthalo-300">
                        <BriefcaseBadge />
                        {experience.company}
                      </div>
                      <h3 className="text-xl font-semibold text-white">{experience.role}</h3>
                      <p className="max-w-3xl text-sm leading-7 text-slate-300">{experience.summary}</p>
                    </div>

                    <div className="flex flex-wrap gap-2 text-sm text-slate-300">
                      <span className="rounded-full border border-blue-900/40 bg-slate-900/70 px-3 py-1">
                        {experience.date}
                      </span>
                      <span className="rounded-full border border-blue-900/40 bg-slate-900/70 px-3 py-1">
                        {experience.location}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="py-20 sm:py-24">
          <div className="container px-4 sm:px-6">
            <SectionHeading
              eyebrow="Education"
              title="Formal training in CS and AI"
              description="The academic side of the portfolio spans computer science, artificial intelligence, machine learning, and production-oriented software fundamentals."
            />

            <div className="mt-12 grid gap-4 lg:grid-cols-3">
              {education.map((item) => (
                <article
                  key={`${item.school}-${item.date}`}
                  className="rounded-3xl border border-blue-900/40 bg-slate-950/60 p-6 shadow-xl backdrop-blur-sm"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="rounded-2xl border border-phthalo-500/20 bg-phthalo-500/10 p-3">
                      <GraduationCap className="h-5 w-5 text-phthalo-300" />
                    </div>
                    <span className="rounded-full border border-blue-900/40 bg-slate-900/70 px-3 py-1 text-xs text-slate-300">
                      {item.date}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-white">{item.school}</h3>
                  <p className="mt-2 text-sm text-slate-300">{item.degree}</p>
                  <p className="mt-3 text-sm text-phthalo-300">Grade: {item.grade}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{item.summary}</p>
                  <p className="mt-4 text-sm text-slate-500">{item.location}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="py-20 sm:py-24">
          <div className="container px-4 sm:px-6">
            <SectionHeading
              eyebrow="Projects"
              title="Selected work from the live portfolio"
              description="These projects show the mix of computer vision, research, and practical software systems behind the Machine Learning Engineer focus."
            />

            <div className="mt-12 grid gap-4 lg:grid-cols-2">
              {projects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-20 sm:py-24">
          <div className="container px-4 sm:px-6">
            <SectionHeading
              eyebrow="Contact"
              title="Let's talk"
              description="For roles, research, or collaborations, email is the fastest way to reach me."
            />

            <div className="mt-12">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-blue-900/40 py-10">
        <div className="container flex flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-lg font-semibold text-white">Umang Shah</p>
            <p className="mt-1 text-sm text-slate-500">
              Machine Learning Engineer focused on computer vision, research, and product delivery.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {socialLinks.map((link) => (
              <Button
                key={link.label}
                asChild
                variant="ghost"
                size="icon"
                className="rounded-full bg-slate-950/60 text-slate-400 hover:bg-slate-900 hover:text-white"
              >
                <Link href={link.href} target={link.href.startsWith("mailto:") ? undefined : "_blank"} rel={link.href.startsWith("mailto:") ? undefined : "noreferrer"}>
                  <link.icon className="h-4 w-4" />
                  <span className="sr-only">{link.label}</span>
                </Link>
              </Button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm uppercase tracking-[0.3em] text-phthalo-300">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-8 text-slate-400 sm:text-lg">{description}</p>
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-blue-900/40 bg-slate-950/60 p-6 shadow-xl backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-phthalo-500/50">
      <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-phthalo-500/10 to-phthalo-700/10 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Selected project</p>
            <h3 className="mt-2 text-2xl font-semibold text-white">{project.title}</h3>
          </div>
          <span className="rounded-full border border-phthalo-500/20 bg-phthalo-500/10 px-3 py-1 text-xs text-phthalo-300">
            {project.focus}
          </span>
        </div>

        <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">{project.summary}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-blue-900/40 bg-slate-900/70 px-3 py-1 text-xs text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          {project.links.map((link) => (
            <Button
              key={link.label}
              asChild
              size="sm"
              className={
                link.external
                  ? "bg-slate-950 text-slate-200 hover:bg-slate-900"
                  : "bg-gradient-to-r from-phthalo-600 to-phthalo-800 hover:from-phthalo-500 hover:to-phthalo-700"
              }
            >
              <Link href={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noreferrer" : undefined}>
                {link.label}
                {link.external ? <ExternalLink className="ml-2 h-4 w-4" /> : <ArrowRight className="ml-2 h-4 w-4" />}
              </Link>
            </Button>
          ))}
        </div>
      </div>
    </article>
  )
}

function SkillProgressCard({ skill }: { skill: Skill }) {
  return (
    <article className="group relative w-56 shrink-0 overflow-hidden rounded-xl border border-blue-900/40 bg-slate-950/60 p-5 shadow-xl backdrop-blur-sm transition duration-300 hover:border-phthalo-500/50">
      <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-phthalo-500/10 to-phthalo-700/10 opacity-25 blur transition duration-500 group-hover:opacity-100" />

      <div className="relative">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-white">{skill.name}</h3>
            <p className="mt-1 text-xs text-slate-500">{skill.category}</p>
          </div>
          <span className="text-sm font-medium text-phthalo-300">{skill.level}%</span>
        </div>

        <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-phthalo-600 to-phthalo-800"
            style={{ width: `${skill.level}%` }}
          />
        </div>
      </div>
    </article>
  )
}

function BriefcaseBadge() {
  return <SquareTerminal className="h-4 w-4 text-phthalo-300" />
}
