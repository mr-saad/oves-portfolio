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

/**
 * Skills Component
 * Interactive hierarchical tree structure displaying design disciplines,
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
      className="py-2 sm:py-4"
    >
      <div className="max-w-2xl">
        {/* Root Node */}
        <div className="flex items-center gap-3">
          <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#F0EFE0] text-black font-semibold text-sm sm:text-base tracking-wide shadow-sm">
            <span className="w-2 h-2 rounded-full bg-black" />
            Skills
          </div>
          <span className="text-xs text-zinc-500 font-light">
            {SKILL_TREE.reduce((sum, g) => sum + g.items.length, 0)} nodes
          </span>
        </div>

        {/* Main Vertical Trunk */}
        <div className="relative ml-6 sm:ml-7 pt-6 space-y-6">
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
                className="relative pl-8 sm:pl-10"
              >
                {/* Vertical line from root/previous sibling to this branch */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 -top-6 w-px bg-white/15 ${
                    isLastGroup ? "h-[46px]" : "bottom-0"
                  }`}
                />

                {/* Horizontal L-connector to Category Node */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[21px] w-8 sm:w-10 h-px bg-white/15"
                />

                {/* Branch Joint Dot */}
                <span
                  aria-hidden="true"
                  className="absolute left-[-3.5px] top-[18px] w-2 h-2 rounded-full bg-[#F0EFE0]/80 ring-4 ring-black"
                />

                {/* Category Node Button */}
                <button
                  type="button"
                  onClick={() => toggleGroup(group.category)}
                  aria-expanded={isOpen}
                  className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#1a1a1a] border border-white/10 text-[#E1E1E1] font-medium text-sm sm:text-base cursor-pointer transition-all duration-300 hover:border-[#F0EFE0]/60 hover:text-[#F0EFE0]"
                >
                  <span>{group.category}</span>
                  <span className="text-xs text-zinc-500 font-light tabular-nums">
                    {group.items.length}
                  </span>
                  <ChevronDown
                    size={15}
                    className={`text-zinc-400 transition-transform duration-300 group-hover:text-[#F0EFE0] ${
                      isOpen ? "rotate-0" : "-rotate-90"
                    }`}
                  />
                </button>

                {/* Nested Child Leaves */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.ul
                      key="leaves"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="relative ml-5 sm:ml-6 pt-3 pb-1 space-y-2.5">
                        {group.items.map((skill, skillIndex) => {
                          const isLastLeaf = skillIndex === group.items.length - 1

                          return (
                            <motion.li
                              key={skill}
                              initial={{ opacity: 0, x: -8 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: -6 }}
                              transition={{
                                duration: 0.22,
                                delay: skillIndex * 0.04,
                              }}
                              className="relative pl-7 sm:pl-9 flex items-center"
                            >
                              {/* Vertical line connecting child leaves */}
                              <span
                                aria-hidden="true"
                                className={`absolute left-0 -top-3 w-px bg-white/12 ${
                                  isLastLeaf ? "h-[31px]" : "bottom-0"
                                }`}
                              />

                              {/* Horizontal elbow line to leaf pill */}
                              <span
                                aria-hidden="true"
                                className="absolute left-0 top-1/2 -translate-y-1/2 w-7 sm:w-9 h-px bg-white/12"
                              />

                              {/* Leaf Node Dot */}
                              <span
                                aria-hidden="true"
                                className="absolute left-[-2.5px] top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-zinc-500"
                              />

                              {/* Leaf Skill Pill */}
                              <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-white/12 bg-white/[0.02] text-[#E1E1E1] text-sm font-light transition-all duration-300 hover:border-[#F0EFE0]/60 hover:bg-[#F0EFE0]/10 hover:text-[#F0EFE0] hover:translate-x-0.5 cursor-default">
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
