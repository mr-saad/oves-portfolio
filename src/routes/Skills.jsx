import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronDown } from "lucide-react"
import pageAnimation from "../lib/pageAnimation"

const SKILL_TREE = [
  {
    category: "UX Skills",
    items: [
      "Research",
      "Wireframing",
      "Prototyping",
      "Journey maps",
      "Usability testing",
    ],
  },
  {
    category: "UI Skills",
    items: [
      "Visual design",
      "Typography",
      "Color theory",
      "Design system",
    ],
  },
  {
    category: "Tools & Services",
    items: ["Figma", "Canva", "Photoshop", "Wordpress"],
  },
  {
    category: "Others",
    items: ["HTML", "CSS"],
  },
]

const listVariants = {
  open: {
    height: "auto",
    opacity: 1,
    transition: {
      height: { duration: 0.45, ease: [0.25, 1, 0.5, 1] },
      opacity: { duration: 0.25 },
      staggerChildren: 0.14,
      delayChildren: 0.08,
    },
  },
  closed: {
    height: 0,
    opacity: 0,
    transition: {
      when: "afterChildren",
      staggerChildren: 0.1,
      staggerDirection: -1,
      height: { duration: 0.45, ease: [0.25, 1, 0.5, 1] },
      opacity: { duration: 0.25 },
    },
  },
}

const nodeVariants = {
  open: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: [0.25, 1, 0.5, 1],
    },
  },
  closed: {
    opacity: 0,
    y: -10,
    scale: 0.96,
    transition: {
      duration: 0.35,
      ease: [0.25, 1, 0.5, 1],
    },
  },
}

/**
 * Skills Component
 * Horizontal hierarchical tree structure displaying design disciplines,
 * tools, and technical competencies.
 */
export default function Skills() {
  const [expanded, setExpanded] = useState(() =>
    SKILL_TREE.reduce((acc, group) => {
      acc[group.category] = true
      return acc
    }, {})
  )

  const toggleGroup = (category) => {
    setExpanded((prev) => ({
      ...prev,
      [category]: !prev[category],
    }))
  }

  return (
    <motion.div
      transition={{ duration: 0.5 }}
      variants={pageAnimation}
      initial="initial"
      animate="animate"
      exit="exit"
      className="py-4 sm:py-6"
    >
      <div className="overflow-x-auto pb-4">
        <div className="min-w-[700px] flex flex-col items-center">
          {/* Root Node */}
          <div className="inline-flex items-center px-6 py-2.5 rounded-full bg-[#F0EFE0] text-black font-semibold text-sm sm:text-base tracking-wide shadow-sm">
            Skills
          </div>

          {/* Vertical stem from Root to Horizontal Crossbar */}
          <div aria-hidden="true" className="w-px h-8 bg-white/20" />

          {/* Horizontal Branches Grid */}
          <div className="grid grid-cols-4 w-full">
            {SKILL_TREE.map((group, groupIndex) => {
              const isFirst = groupIndex === 0
              const isLast = groupIndex === SKILL_TREE.length - 1
              const isOpen = expanded[group.category]

              return (
                <motion.div
                  key={group.category}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.08 * groupIndex,
                    ease: "easeOut",
                  }}
                  className="relative flex flex-col items-center px-2"
                >
                  {/* Top Horizontal Crossbar Segment */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 h-px bg-white/20 ${
                      isFirst
                        ? "left-1/2 right-0"
                        : isLast
                          ? "left-0 right-1/2"
                          : "left-0 right-0"
                    }`}
                  />

                  {/* Joint Dot on Crossbar */}
                  <span
                    aria-hidden="true"
                    className="absolute top-[-3.5px] left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#F0EFE0]/80 ring-4 ring-black"
                  />

                  {/* Vertical stem from Crossbar to Category Node */}
                  <span aria-hidden="true" className="w-px h-7 bg-white/20" />

                  {/* Category Node Button */}
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => toggleGroup(group.category)}
                    aria-expanded={isOpen}
                    className="group inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-[#1a1a1a] border border-white/10 text-[#E1E1E1] font-medium text-sm whitespace-nowrap cursor-pointer transition-all duration-300 hover:border-[#F0EFE0]/60 hover:text-[#F0EFE0]"
                  >
                    <span>{group.category}</span>
                    <ChevronDown
                      size={14}
                      className={`text-zinc-400 transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:text-[#F0EFE0] ${
                        isOpen ? "rotate-0" : "-rotate-90"
                      }`}
                    />
                  </motion.button>

                  {/* Vertical Leaf List */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.ul
                        key="leaves"
                        variants={listVariants}
                        initial="closed"
                        animate="open"
                        exit="closed"
                        className="overflow-hidden w-full flex flex-col items-center"
                      >
                        {group.items.map((skill) => (
                          <motion.li
                            key={skill}
                            variants={nodeVariants}
                            className="flex flex-col items-center"
                          >
                            {/* Connector line between category/previous leaf and this leaf */}
                            <span
                              aria-hidden="true"
                              className="w-px h-4 bg-white/15"
                            />

                            {/* Leaf Skill Pill */}
                            <span className="inline-flex items-center justify-center px-4 py-1.5 rounded-full border border-white/12 bg-white/[0.02] text-[#E1E1E1] text-sm font-light whitespace-nowrap transition-all duration-300 hover:border-[#F0EFE0]/60 hover:bg-[#F0EFE0]/10 hover:text-[#F0EFE0] hover:-translate-y-0.5 cursor-default">
                              {skill}
                            </span>
                          </motion.li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
