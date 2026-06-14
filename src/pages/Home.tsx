import { useEffect } from 'react'
import Button from '../components/Button'

export default function Home() {
  useEffect(() => {
    document.title = 'Prosthetics Hero'
  }, [])

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f0f0ee]">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_215831_c6a8989c-d716-4d8d-8745-e972a2eec711.mp4"
      />

      <div className="relative z-10 flex flex-col min-h-screen">
        <div className="flex-1 flex items-end pb-10 sm:pb-16 lg:pb-20 px-6 sm:px-12 md:px-20 lg:px-28">
          <div className="max-w-xs">
            <a
              href="#"
              className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-blue-500 hover:text-blue-600 transition-colors mb-3 group"
            >
              Seen on Shark Tank in India
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">
                &rarr;
              </span>
            </a>

            <h1 className="text-[1.5rem] sm:text-[1.75rem] leading-[1.15] font-medium text-gray-900 tracking-tight mb-3">
              Simple, smart prosthetics made for people who keep fighting.
            </h1>

            <p className="text-[13px] text-gray-400 font-normal mb-3">
              Reclaim your movement now.
            </p>

            <Button href="/fitting">Try a free fitting</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
