const TIMELINE = [
  {
    year: '2019',
    title: 'Founded in Mumbai',
    description: 'A small team of biomedical engineers and designers set out to make prosthetics affordable and accessible across India.',
  },
  {
    year: '2021',
    title: 'First 100 Users',
    description: 'Reached our first 100 active users, with fittings conducted across 12 cities.',
  },
  {
    year: '2023',
    title: 'Shark Tank India',
    description: 'Featured on Shark Tank India, gaining national recognition and partnerships with leading hospitals.',
  },
  {
    year: '2025',
    title: '10,000+ Lives Changed',
    description: 'Crossed 10,000 prosthetic fittings, expanding to Southeast Asia and Africa.',
  },
]

export default function Story() {
  return (
    <div className="min-h-screen bg-[#f0f0ee]">
      <section className="px-6 sm:px-12 md:px-20 lg:px-28 pt-16 sm:pt-24 pb-16">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-blue-500 mb-4">
            Our Story
          </span>

          <h1 className="text-[1.5rem] sm:text-[1.75rem] leading-[1.15] font-medium text-gray-900 tracking-tight mb-4">
            We believe everyone deserves to move freely.
          </h1>

          <p className="text-[13px] text-gray-500 leading-relaxed mb-4">
            Prosthetics Hero was born from a simple idea: prosthetics should be
            simple, affordable, and designed for real life. Our founder, Arjun
            Mehta, watched his grandmother struggle with a prosthetic limb that
            was uncomfortable, expensive, and poorly designed. He knew there had
            to be a better way.
          </p>

          <p className="text-[13px] text-gray-500 leading-relaxed">
            Today, we combine modern materials, 3D printing, and human-centered
            design to create prosthetics that fit naturally and feel like part of
            you. Every product we make is tested with real users before it
            reaches your hands.
          </p>
        </div>
      </section>

      <section className="px-6 sm:px-12 md:px-20 lg:px-28 pb-16 sm:pb-24">
        <h2 className="text-[1.25rem] font-medium text-gray-900 tracking-tight mb-8">
          Key Milestones
        </h2>

        <div className="relative border-l-2 border-gray-300 ml-3 space-y-8">
          {TIMELINE.map((item) => (
            <div key={item.year} className="relative pl-8">
              <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-blue-500 border-2 border-[#f0f0ee]" />

              <span className="text-[11.5px] font-medium text-blue-500">
                {item.year}
              </span>
              <h3 className="text-[1.125rem] font-medium text-gray-900 mt-1">
                {item.title}
              </h3>
              <p className="text-[13px] text-gray-500 mt-1 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
