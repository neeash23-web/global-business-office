
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Image as ImageIcon } from 'lucide-react'

const galleryItems = [
  {
    title: 'Residential Cleaning',
    category: 'Residential',
    image:
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Commercial Office Cleaning',
    category: 'Commercial',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Carpet Cleaning',
    category: 'Carpet',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Floor Cleaning',
    category: 'Floor Care',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Window Cleaning',
    category: 'Residential',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Move-In / Move-Out Cleaning',
    category: 'Residential',
    image:
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Post-Construction Cleaning',
    category: 'Commercial',
    image:
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Professional Floor Care',
    category: 'Floor Care',
    image:
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Pressure Washing',
    category: 'Pressure Washing',
    image:
      'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=1000&q=85',
  },
]

const categories = [
  'All',
  'Residential',
  'Commercial',
  'Carpet',
  'Floor Care',
  'Pressure Washing',
]

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredItems =
    activeCategory === 'All'
      ? galleryItems
      : galleryItems.filter(
          (item) => item.category === activeCategory,
        )

  return (
    <div className="bg-white">
      <section className="bg-[#102B4E] px-6 py-24 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <div className="mb-5 flex justify-center">
            <div className="rounded-full bg-white/10 p-4">
              <ImageIcon size={32} />
            </div>
          </div>

          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-blue-200">
            Our Gallery
          </p>

          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
            A Cleaner Environment Starts Here
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-blue-100">
            Explore examples of the spaces and cleaning services
            we are passionate about. Our gallery uses illustrative
            stock photography.
          </p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="font-bold uppercase tracking-widest text-blue-700">
              Our Work
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-[#102B4E] md:text-4xl">
              Cleaning Services Gallery
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
              Browse the different cleaning categories offered by
              Global Business Office, LLC.
            </p>
          </div>

          <div className="mb-12 flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-6 py-3 text-sm font-semibold transition ${
                  activeCategory === category
                    ? 'bg-[#102B4E] text-white shadow-lg'
                    : 'border border-gray-200 bg-white text-gray-600 hover:border-blue-700 hover:text-blue-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <div
                key={item.title}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#102B4E]/80 via-transparent to-transparent opacity-80" />

                  <span className="absolute bottom-5 left-5 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-[#102B4E]">
                    {item.category}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#102B4E]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Professional cleaning solutions for cleaner,
                    more comfortable spaces.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-[#102B4E] px-8 py-14 text-center text-white md:px-16">
          <h2 className="text-3xl font-extrabold md:text-4xl">
            Ready for a Cleaner Space?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
            Let us help you maintain a clean and welcoming
            residential or commercial environment in Omaha and
            surrounding areas.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-lg bg-white px-8 py-4 font-bold text-[#102B4E] transition hover:bg-blue-50"
          >
            Request a Quote
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </div>
  )
}
