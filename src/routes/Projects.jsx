import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Swiper, SwiperSlide } from "swiper/react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import "swiper/css"

import defaultProjects from "../lib/projects"
import pageAnimation from "../lib/pageAnimation"
import { client, urlFor } from "../lib/sanity"

/**
 * Projects Component
 * Interactive swipeable portfolio showcase with Sanity CMS integration
 * and graceful fallback to static project list.
 */
export default function Projects() {
  const swiper = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [projectsList, setProjectsList] = useState(defaultProjects)

  useEffect(() => {
    if (!client) return

    let isMounted = true

    client
      .fetch(
        `*[_type == "project"] | order(order asc, _createdAt desc) {
          title,
          desc,
          url,
          image,
          img
        }`
      )
      .then((data) => {
        if (!isMounted || !Array.isArray(data) || data.length === 0) return

        const formatted = data.map((item) => {
          let resolvedImage = "/images/aroramudart.png"
          if (item.image) {
            resolvedImage = urlFor(item.image)?.auto("format")?.width(800)?.url() || resolvedImage
          } else if (item.img) {
            resolvedImage = item.img.startsWith("http") ? item.img : `/images/${item.img}`
          }

          return {
            title: item.title || "Untitled Project",
            desc: item.desc || "",
            url: item.url || "#",
            img: resolvedImage,
          }
        })

        setProjectsList(formatted)
        setActiveIndex(0)
      })
      .catch((err) => {
        console.warn("Could not fetch projects from Sanity, using default fallback:", err)
      })

    return () => {
      isMounted = false
    }
  }, [])

  const currentCount = projectsList.length

  return (
    <motion.div
      transition={{ duration: 0.5 }}
      variants={pageAnimation}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-col items-center w-full"
    >
      {/* Project Card Carousel */}
      <div className="w-full max-w-[350px] sm:max-w-[370px] mx-auto">
        <Swiper
          onSwiper={(e) => {
            swiper.current = e
          }}
          onSlideChange={(e) => {
            setActiveIndex(e.activeIndex)
          }}
          speed={500}
          className="rounded-lg w-full"
        >
          {projectsList.map(({ img, title, desc, url }) => {
            const imageSrc = img.startsWith("http") || img.startsWith("/") ? img : `/images/${img}`
            return (
              <SwiperSlide
                key={title}
                className="p-1.5 flex! justify-center cursor-grab active:cursor-grabbing"
              >
                <div className="w-full">
                  {/* Project Mockup / Screenshot */}
                  <div className="overflow-hidden rounded-lg border border-white/10 shadow-2xl bg-zinc-900/40">
                    <img
                      src={imageSrc}
                      className="w-full aspect-square object-cover"
                      alt={`Oves Arora Portfolio - ${title} Project`}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  {/* Project Details */}
                  <h2 className="text-lg highlight mt-3.5 leading-tight font-medium">
                    {title}
                  </h2>
                  <p className="mb-4 mt-1.5 text-sm text-zinc-400 font-light leading-snug">
                    {desc}
                  </p>

                  {/* Checkout Link CTA */}
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn group !py-2.5 !px-4 !text-sm !gap-2.5"
                  >
                    <span className="relative z-10">Checkout!</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="relative z-10 transition-transform duration-600 group-hover:translate-x-1 group-focus-visible:translate-x-1"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </SwiperSlide>
            )
          })}
        </Swiper>
      </div>

      {/* Pagination Bar with Animated Page Count */}
      <div className="grid grid-cols-3 items-center w-full max-w-[440px] sm:max-w-[480px] mx-auto my-7 px-4">
        {/* Previous Button */}
        <div className="flex justify-start">
          <motion.button
            type="button"
            aria-label="Previous Project"
            onClick={() => swiper.current?.slidePrev()}
            disabled={activeIndex === 0}
            whileHover={activeIndex > 0 ? { x: -2 } : {}}
            whileTap={activeIndex > 0 ? { scale: 0.95 } : {}}
            className="flex items-center gap-1.5 text-sm font-light transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-30 text-zinc-400 hover:text-white"
          >
            <ChevronLeft size={16} strokeWidth={1.5} />
            <span>Previous</span>
          </motion.button>
        </div>

        {/* Rolling Page Counter (Current / Total) */}
        <div className="flex justify-center items-center text-sm font-light tabular-nums tracking-wider select-none">
          <div className="relative overflow-hidden h-5 w-4 flex justify-center items-center">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={activeIndex}
                initial={{ y: 8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -8, opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="absolute text-white font-bold"
              >
                {activeIndex + 1}
              </motion.span>
            </AnimatePresence>
          </div>
          <span className="mx-1 text-zinc-500 font-light">/</span>
          <span className="text-zinc-500 font-light">{currentCount}</span>
        </div>

        {/* Next Button */}
        <div className="flex justify-end">
          <motion.button
            type="button"
            aria-label="Next Project"
            onClick={() => swiper.current?.slideNext()}
            disabled={activeIndex >= currentCount - 1}
            whileHover={activeIndex < currentCount - 1 ? { x: 2 } : {}}
            whileTap={activeIndex < currentCount - 1 ? { scale: 0.95 } : {}}
            className="flex items-center gap-1.5 text-sm font-light transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-30 text-zinc-400 hover:text-white"
          >
            <span>Next</span>
            <ChevronRight size={16} strokeWidth={1.5} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}
