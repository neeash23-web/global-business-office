
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Home,
  Building2,
  Armchair,
  Layers,
  PanelsTopLeft,
  Droplets,
  Truck,
  HardHat,
  CheckCircle2,
  Sparkles,
} from 'lucide-react'

const services = [
  {
    icon: Home,
    title: 'Residential Cleaning',
    description:
      'Keep your home clean, comfortable and welcoming with residential cleaning services tailored to your household needs.',
    features: [
      'General home cleaning',
      'Kitchen and bathroom cleaning',
      'Dusting and surface cleaning',
      'Living area cleaning',
    ],
  },
  {
    icon: Building2,
    title: 'Commercial Janitorial Cleaning',
    description:
      'Maintain a clean and professional working environment with janitorial services for offices and commercial properties.',
    features: [
      'Office cleaning',
      'Common area cleaning',
      'Restroom cleaning',
      'Commercial floor care',
    ],
  },
  {
    icon: Armchair,
    title: 'Carpet Cleaning',
    description:
      'Give carpets the attention they need with cleaning services designed to improve the appearance of your indoor spaces.',
    features: [
      'Carpet surface cleaning',
      'Spot treatment',
      'Carpet maintenance',
      'Residential and commercial carpets',
    ],
  },
  {
    icon: Layers,
    title: 'Floor Cleaning',
    description:
      'Maintain clean and presentable floors across residential and commercial environments.',
    features: [
      'Floor surface cleaning',
      'Hard floor maintenance',
      'Commercial floor cleaning',
      'Residential floor cleaning',
    ],
  },
  {
    icon: PanelsTopLeft,
    title: 'Window Cleaning',
    description:
      'Keep your glass surfaces clean and presentable with professional window cleaning services.',
    features: [
      'Interior window cleaning',
      'Exterior window cleaning',
      'Glass surface cleaning',
      'Window frame cleaning',
    ],
  },
  {
    icon: Droplets,
    title: 'Pressure Washing',
    description:
      'Improve the appearance of suitable exterior surfaces through pressure washing services.',
    features: [
      'Driveway pressure washing',
      'Walkway cleaning',
      'Patio and outdoor surface cleaning',
      'Exterior surface cleaning',
    ],
  },
  {
    icon: Truck,
    title: 'Move-In / Move-Out Cleaning',
    description:
      'Prepare properties for new occupants or help restore cleanliness after a move.',
    features: [
      'Empty property cleaning',
      'Kitchen and bathroom cleaning',
      'Interior surface cleaning',
      'Floor and room cleaning',
    ],
  },
  {
    icon: HardHat,
    title: 'Post-Construction Cleaning',
    description:
      'Cleaning solutions for newly constructed or renovated properties before they are occupied or used.',
    features: [
      'Post-renovation cleaning',
      'Dust and debris removal',
      'Surface cleaning',
      'Final property cleaning',
    ],
  },
]

export default function Services() {
  return (
    <div>
      {/* PAGE HERO */}
      <section className="bg-[#102B4E] px-5 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <p className="font-semibold uppercase tracking-widest text-blue-300">
            What We Offer
          </p>

          <h1 className="mt-5 text-4xl font-extrabold md:text-6xl">
            Our Cleaning Services
          </h1>

          <p className="mt-6 leading-8 text-blue-100">
            Explore our residential and commercial cleaning
            solutions designed to help maintain clean,
            comfortable and professional environments.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-7 py-4 font-bold text-[#102B4E] transition hover:bg-blue-100"
          >
            Request a Quote
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>

      {/* SERVICES INTRODUCTION */}
      <section className="mx-auto max-w-4xl px-5 py-16 text-center">
        <Sparkles className="mx-auto text-blue-600" size={38} />

        <h2 className="mt-5 text-3xl font-bold text-[#102B4E]">
          Cleaning Solutions for Every Space
        </h2>

        <p className="mt-5 leading-8 text-gray-600">
          GLOBAL BUSINESS OFFICE, LLC provides a range of
          cleaning services for homes, offices and other
          properties in Omaha, Nebraska, and surrounding areas.
          Contact us to discuss your specific requirements.
        </p>
      </section>

      {/* SERVICES GRID */}
      <section className="bg-slate-50 px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-2">
            {services.map((service, index) => {
              const Icon = service.icon

              return (
                <div
                  key={service.title}
                  className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-start gap-5">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <Icon size={29} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-blue-600">
                        SERVICE 0{index + 1}
                      </p>

                      <h3 className="mt-1 text-xl font-bold text-[#102B4E]">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-6 leading-7 text-gray-600">
                    {service.description}
                  </p>

                  <div className="mt-6">
                    <h4 className="font-semibold text-[#102B4E]">
                      Service includes:
                    </h4>

                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-sm text-gray-600"
                        >
                          <CheckCircle2
                            size={17}
                            className="mt-0.5 shrink-0 text-blue-600"
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to="/contact"
                    className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-700 transition hover:text-blue-900"
                  >
                    Enquire About This Service
                    <ArrowRight size={17} />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-[#102B4E] px-5 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold md:text-4xl">
            Looking for Professional Cleaning Services?
          </h2>

          <p className="mt-5 leading-8 text-blue-100">
            Tell us about your property and cleaning requirements.
            Our team is ready to discuss your needs.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-8 py-4 font-bold text-[#102B4E] transition hover:bg-blue-100"
          >
            Contact Us Today
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </div>
  )
}
