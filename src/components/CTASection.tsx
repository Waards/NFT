import { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import Hls from "hls.js"

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" as const },
  transition: { duration: 0.6, delay, ease: "easeOut" as const },
})

export default function CTASection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const hlsUrl =
    "https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8"

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (Hls.isSupported()) {
      const hls = new Hls()
      hls.loadSource(hlsUrl)
      hls.attachMedia(video)
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {})
      })
      return () => hls.destroy()
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = hlsUrl
      video.addEventListener("loadedmetadata", () => {
        video.play().catch(() => {})
      })
    }
  }, [])

  return (
    <section className="relative py-32 md:py-44 px-4 border-t border-border/30 overflow-hidden">
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      <div className="absolute inset-0 bg-background/45 z-[1]" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-7xl mx-auto">
        <motion.div {...fadeUp(0.1)} className="mb-6">
          <div className="relative w-10 h-10 flex items-center justify-center mx-auto">
            <div className="absolute w-10 h-10 rounded-full border-2 border-foreground/60" />
            <div className="w-5 h-5 rounded-full border border-foreground/60" />
          </div>
        </motion.div>

        <motion.h2
          {...fadeUp(0.15)}
          className="text-5xl md:text-7xl lg:text-8xl font-serif italic font-normal tracking-[-1px] mb-6"
        >
          Start Your Journey
        </motion.h2>

        <motion.p
          {...fadeUp(0.2)}
          className="text-muted-foreground text-lg max-w-lg mx-auto mb-10"
        >
          Join a growing community of readers and writers who are redefining
          what newsletters can be.
        </motion.p>

        <motion.div
          {...fadeUp(0.25)}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="bg-foreground text-background rounded-lg px-8 py-3.5 text-sm font-medium"
          >
            Subscribe Now
          </motion.button>
          <button className="liquid-glass rounded-lg px-8 py-3.5 text-sm font-medium text-foreground">
            Start Writing
          </button>
        </motion.div>
      </div>
    </section>
  )
}
