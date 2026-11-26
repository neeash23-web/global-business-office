
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Clock,
  CheckCircle2,
  MapPin,
  Home as HomeIcon,
  Building2,
  Armchair,
  Layers,
  PanelsTopLeft,
  Droplets,
  Truck,
  HardHat,
} from 'lucide-react'

import ServiceCard from '../components/ServiceCard'

const services = [
  {
    icon: HomeIcon,
    title: 'Residential Cleaning',
    description:
      'Cleaning solutions designed to keep homes fresh, comfortable and welcoming.',
  },
  {
    icon: Building2,
    title: 'Commercial Janitorial',
    description:
      'Professional cleaning and janitorial services for offices and business premises.',
  },
  {
    icon: Armchair,
    title: 'Carpet Cleaning',
    description:
      'Carpet cleaning services to help maintain clean and presentable indoor spaces.',
  },
  {
    icon: Layers,
    title: 'Floor Cleaning',
    description:
      'Cleaning and care for different floor surfaces in residential and commercial spaces.',
  },
  {
    icon: PanelsTopLeft,
    title: 'Window Cleaning',
    description:
      'Window cleaning services that help maintain clear and clean glass surfaces.',
  },
  {
    icon: Droplets,
    title: 'Pressure Washing',
    description:
      'Pressure washing for suitable exterior surfaces around homes and businesses.',
  },
  {
    icon: Truck,
    title: 'Move-In / Move-Out Cleaning',
    description:
      'Cleaning services to prepare properties for new occupants or after a move.',
  },
  {
    icon: HardHat,
    title: 'Post-Construction Cleaning',
    description:
      'Cleaning services for newly constructed or renovated properties.',
  },
]

const benefits = [
  'Residential and commercial cleaning',
  'Professional cleaning solutions',
  'Serving Omaha and surrounding areas',
]

export default function Home() {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="bg-slate-50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
              <Sparkles size={16} />
              Professional Cleaning Services
            </div>

            <h1 className="text-4xl font-extrabold leading-tight text-[#102B4E] md:text-6xl">
              A Cleaner Space.
              <span className="block text-blue-600">
                A Better Experience.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
              From homes to commercial spaces, GLOBAL BUSINESS OFFICE, LLC
              provides dependable cleaning solutions to help keep your
              environment fresh, clean and welcoming.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#102B4E] px-7 py-4 font-semibold text-white transition hover:bg-blue-700"
              >
                Request a Quote
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/services"
                className="rounded-lg border border-[#102B4E] px-7 py-4 font-semibold text-[#102B4E] transition hover:bg-blue-50"
              >
                Explore Services
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap gap-5 text-sm font-medium text-gray-600">
              <span className="flex items-center gap-2">
                <ShieldCheck className="text-blue-600" size={19} />
                Insured & Licensed
              </span>

              <span className="flex items-center gap-2">
                <Clock className="text-blue-600" size={19} />
                Reliable Service
              </span>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=85"
              alt="Professional cleaning service"
              className="h-[380px] w-full rounded-2xl object-cover shadow-xl md:h-[520px]"
            />

            <div className="absolute -bottom-6 left-4 right-4 rounded-xl bg-white p-5 shadow-lg md:-left-8 md:right-12">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-blue-100 p-3 text-blue-700">
                  <CheckCircle2 size={27} />
                </div>

                <div>
                  <h3 className="font-bold text-[#102B4E]">
                    Your Cleaning Partner
                  </h3>
                  <p className="text-sm text-gray-500">
                    Residential & Commercial Cleaning
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPANY INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-5 py-20 text-center">
        <p className="font-semibold uppercase tracking-widest text-blue-600">
          Welcome to Global Business Office
        </p>

        <h2 className="mt-4 text-3xl font-bold text-[#102B4E] md:text-4xl">
          Professional Cleaning You Can Depend On
        </h2>

        <p className="mx-auto mt-5 max-w-3xl leading-8 text-gray-600">
          We provide residential and commercial janitorial and cleaning
          services in Omaha, Nebraska, and surrounding communities.
          Our goal is to help create cleaner, more comfortable spaces
          for homes and businesses.
        </p>

        <ul className="mx-auto mt-8 inline-flex flex-col gap-3 text-left text-gray-700">
          {benefits.map((benefit) => (
            <li key={benefit} className="flex items-center gap-3">
              <CheckCircle2 size={19} className="text-blue-600" />
              {benefit}
            </li>
          ))}
        </ul>
      </section>

      {/* CLEANING SERVICES */}
      <section className="bg-slate-50 px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="font-semibold uppercase tracking-widest text-blue-600">
              What We Do
            </p>

            <h2 className="mt-4 text-3xl font-bold text-[#102B4E] md:text-4xl">
              Our Professional Cleaning Services
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              From everyday cleaning to specialised property cleaning,
              explore the services we offer in Omaha and surrounding areas.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-lg bg-[#102B4E] px-7 py-4 font-semibold text-white transition hover:bg-blue-700"
            >
              View All Services
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-white px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-semibold uppercase tracking-widest text-blue-600">
              Why Choose Us
            </p>

            <h2 className="mt-4 text-3xl font-bold text-[#102B4E] md:text-4xl">
              Cleaning Services That Put Your Space First
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              We are committed to providing dependable cleaning
              solutions for residential and commercial properties.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl bg-slate-50 p-8 text-center">
              <ShieldCheck className="mx-auto text-blue-600" size={40} />

              <h3 className="mt-5 text-xl font-bold text-[#102B4E]">
                Insured & Licensed
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                We operate as an insured and licensed cleaning business.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-8 text-center">
              <Sparkles className="mx-auto text-blue-600" size={40} />

              <h3 className="mt-5 text-xl font-bold text-[#102B4E]">
                Professional Cleaning
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                We offer a range of cleaning services for homes and businesses.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-8 text-center">
              <MapPin className="mx-auto text-blue-600" size={40} />

              <h3 className="mt-5 text-xl font-bold text-[#102B4E]">
                Local Service Area
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                Serving Omaha, Nebraska, and surrounding communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* REQUEST A QUOTE */}
      <section className="bg-[#102B4E] px-5 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold md:text-4xl">
            Ready for a Cleaner Space?
          </h2>

          <p className="mt-5 leading-8 text-blue-100">
            Let us know what cleaning service you need.
            Contact our team to discuss your property and request a quote.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-lg bg-white px-8 py-4 font-bold text-[#102B4E] transition hover:bg-blue-100"
          >
            Request Your Quote
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>

      {/* CUSTOMER FEEDBACK */}
      <section className="bg-slate-50 px-5 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-semibold uppercase tracking-widest text-blue-600">
            Your Feedback Matters
          </p>

          <h2 className="mt-4 text-3xl font-bold text-[#102B4E]">
            Help Us Improve Our Services
          </h2>

          <p className="mt-5 leading-8 text-gray-600">
            Your experience and feedback help us understand how
            we can continue improving our cleaning services.
            We value every customer's opinion.
          </p>

          <Link
            to="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-lg border border-[#102B4E] px-7 py-3 font-semibold text-[#102B4E] transition hover:bg-blue-50"
          >
            Share Your Feedback
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  )
}
