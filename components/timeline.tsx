"use client"

import { motion } from "framer-motion"
import { useMobile } from "@/hooks/use-mobile"

const experiences = [
  {
    title: "AI Research and Development Engineer",
    company: "BluB0X Security",
    period: "Jul 2024 - Present",
    description:
      "Designing production computer vision and LLM pipelines for large-scale camera systems, including YOLO floor-plan alignment, GroundedSAM ROI automation, heatmaps, OCR, and GraphRAG assistants.",
  },
  {
    title: "Research Assistant",
    company: "Visual Attention Laboratory, UMass Boston",
    period: "May 2023 - May 2024",
    description:
      "Conducted facial recognition and visual attention research with Keras, MobileNetV2, ONNX, and GroundingDINO, improving recognition accuracy from 96% to 99%.",
  },
  {
    title: "Software Engineer Intern",
    company: "Atsign Inc.",
    period: "May 2023 - Jul 2023",
    description:
      "Built Python SDK capabilities for atProtocol applications with unit tests, GitHub Actions compatibility checks, examples, and developer documentation.",
  },
  {
    title: "Associate Software Engineer",
    company: "GlobalVox",
    period: "Jul 2020 - Jun 2022",
    description:
      "Delivered production CV and backend systems including 100k+ face identification, emotion recognition, YOLO number-plate detection, Django REST APIs, Okta SSO, and payment integrations.",
  },
  {
    title: "Artificial Intelligence Intern",
    company: "GlobalVox",
    period: "Jan 2020 - Jul 2020",
    description:
      "Worked on applied ML and computer vision experiments using machine learning algorithms, scikit-learn, Pandas, NumPy, and image-based model workflows.",
  },
]

export function Timeline() {
  const isMobile = useMobile()

  return (
    <div
      className={`space-y-12 relative ${
        !isMobile
          ? "before:absolute before:inset-0 before:left-1/2 before:ml-0 before:-translate-x-px before:border-l-2 before:border-zinc-700 before:h-full before:z-0"
          : ""
      }`}
    >
      {experiences.map((experience, index) => (
        <div
          key={index}
          className={`relative z-10 flex items-center ${index % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"}`}
        >
          <motion.div
            className={`w-full md:w-1/2 ${index % 2 === 0 ? "md:pl-10" : "md:pr-10"}`}
            initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="relative overflow-hidden rounded-xl bg-slate-950/55 backdrop-blur-sm border border-blue-900/40 p-6 transition-all duration-300 hover:border-phthalo-500/50">
              <div className="absolute -inset-1 bg-gradient-to-r from-phthalo-500/10 to-phthalo-700/10 rounded-xl blur opacity-25 hover:opacity-100 transition duration-1000 hover:duration-200"></div>

              <div className="relative">
                <h3 className="text-xl font-bold">{experience.title}</h3>
                <div className="text-zinc-400 mb-4">
                  {experience.company} | {experience.period}
                </div>
                <p className="text-zinc-300">{experience.description}</p>
              </div>
            </div>
          </motion.div>

          {!isMobile && (
            <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
              <motion.div
                className="w-6 h-6 rounded-full bg-gradient-to-r from-phthalo-600 to-phthalo-800 z-10 flex items-center justify-center"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.3 }}
                viewport={{ once: true }}
              >
                <div className="w-2 h-2 rounded-full bg-white"></div>
              </motion.div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
