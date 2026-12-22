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
 * Responsive tree structure:
 * - Horizontal branching tree on desktop (md+)
 * - Vertical branching tree on mobile & compact screens
 */
export default function Skills() {
  const [expanded, setExpanded] = useState(() =>
    SKILL_TREE.reduce((acc, group) => {
      acc[group.category] = false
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
      {/* Desktop / Tablet: Horizontal Tree */}
      <div className="hidden md:flex flex-col items-center w-full">
        {/* Root Node */}
        <div className="inline-flex items-center px-6 py-2.5 rounded-full bg-[#F0EFE0] text-black font-semibold text-base tracking-wide shadow-sm">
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
                          <span
                            aria-hidden="true"
                            className="w-px h-4 bg-white/15"
                          />
                          <span className="inline-flex items-center justify-center px-4 py-1.5 rounded-full border border-white/12 bg-white/[0.02] text-[#E1E1E1] text-sm font-light whitespace-nowrap transition-all duration-300 hover:border-[#F0EFE0]/60 hover:bg-[#F0EFE0]/10 hover:text-[#F0EFE0] cursor-default">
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

      {/* Mobile / Compact Devices: Vertical Tree */}
      <div className="md:hidden max-w-sm">
        {/* Root Node */}
        <div className="inline-flex items-center px-5 py-2.5 rounded-full bg-[#F0EFE0] text-black font-semibold text-sm tracking-wide shadow-sm">
          Skills
        </div>

        {/* Main Vertical Trunk */}
        <div className="relative ml-6 pt-6 space-y-5">
          {SKILL_TREE.map((group, groupIndex) => {
            const isLastGroup = groupIndex === SKILL_TREE.length - 1
            const isOpen = expanded[group.category]

            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.35,
                  delay: 0.08 * groupIndex,
                  ease: "easeOut",
                }}
                className="relative pl-8"
              >
                {/* Vertical Trunk Segment */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 -top-6 w-px bg-white/20 ${
                    isLastGroup ? "h-[44px]" : "bottom-0"
                  }`}
                />

                {/* Horizontal L-connector to Category Node */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[18px] w-8 h-px bg-white/20"
                />

                {/* Branch Joint Dot */}
                <span
                  aria-hidden="true"
                  className="absolute left-[-3.5px] top-[14.5px] w-2 h-2 rounded-full bg-[#F0EFE0]/80 ring-4 ring-black"
                />

                {/* Category Node Button */}
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => toggleGroup(group.category)}
                  aria-expanded={isOpen}
                  className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a1a1a] border border-white/10 text-[#E1E1E1] font-medium text-sm cursor-pointer transition-all duration-300 hover:border-[#F0EFE0]/60 hover:text-[#F0EFE0]"
                >
                  <span>{group.category}</span>
                  <ChevronDown
                    size={14}
                    className={`text-zinc-400 transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:text-[#F0EFE0] ${
                      isOpen ? "rotate-0" : "-rotate-90"
                    }`}
                  />
                </motion.button>

                {/* Nested Child Leaves */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.ul
                      key="leaves-mobile"
                      variants={listVariants}
                      initial="closed"
                      animate="open"
                      exit="closed"
                      className="overflow-hidden"
                    >
                      <div className="relative ml-5 pt-3 pb-1 space-y-2.5">
                        {group.items.map((skill, skillIndex) => {
                          const isLastLeaf = skillIndex === group.items.length - 1

                          return (
                            <motion.li
                              key={skill}
                              variants={nodeVariants}
                              className="relative pl-7 flex items-center"
                            >
                              {/* Vertical connector */}
                              <span
                                aria-hidden="true"
                                className={`absolute left-0 -top-3 w-px bg-white/15 ${
                                  isLastLeaf ? "h-[30px]" : "bottom-0"
                                }`}
                              />

                              {/* Horizontal elbow */}
                              <span
                                aria-hidden="true"
                                className="absolute left-0 top-1/2 -translate-y-1/2 w-7 h-px bg-white/15"
                              />

                              {/* Leaf Node Dot */}
                              <span
                                aria-hidden="true"
                                className="absolute left-[-2.5px] top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-zinc-500"
                              />

                              {/* Leaf Skill Pill */}
                              <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-white/12 bg-white/[0.02] text-[#E1E1E1] text-sm font-light transition-all duration-300 hover:border-[#F0EFE0]/60 hover:bg-[#F0EFE0]/10 hover:text-[#F0EFE0] cursor-default">
                                {skill}
                              </span>
                            </motion.li>
                          )
                        })}
                      </div>
                    </motion.ul>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </motion.div>
  )
}
