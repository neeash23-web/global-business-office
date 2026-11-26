
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ShieldCheck,
  Target,
  Eye,
  HeartHandshake,
  Sparkles,
  MapPin,
  CheckCircle2,
} from 'lucide-react'

export default function About() {
  return (
    <div>
      {/* PAGE HERO */}
      <section className="bg-[#102B4E] px-5 py-20 text-white">
        <div className="mx-auto max-w-7xl text-center">
          <p className="font-semibold uppercase tracking-widest text-blue-300">
            About Our Company
          </p>

          <h1 className="mt-5 text-4xl font-extrabold md:text-6xl">
            About Global Business Office
          </h1>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-blue-100">
            Professional residential and commercial cleaning services
            dedicated to helping create cleaner, healthier and more
            welcoming spaces.
          </p>
        </div>
      </section>

      {/* COMPANY OVERVIEW */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2">
        <div>
          <p className="font-semibold uppercase tracking-widest text-blue-600">
            Who We Are
          </p>

          <h2 className="mt-4 text-3xl font-bold text-[#102B4E] md:text-4xl">
            Your Cleaning Partner in Omaha, Nebraska
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            GLOBAL BUSINESS OFFICE, LLC is a cleaning services company
            providing residential and commercial janitorial solutions
            in Omaha, Nebraska, and surrounding areas.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            Our services cover different cleaning needs, including
            residential cleaning, commercial janitorial cleaning,
            carpet care, floor cleaning, window cleaning, pressure
            washing, move-in and move-out cleaning, and post-construction
            cleaning.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            We aim to provide dependable cleaning solutions while
            maintaining a professional approach to every service.
          </p>

          <div className="mt-8 flex items-center gap-3 rounded-xl bg-blue-50 p-5">
            <ShieldCheck className="shrink-0 text-blue-700" size={32} />

            <div>
              <h3 className="font-bold text-[#102B4E]">
                Insured & Licensed
              </h3>
              <p className="mt-1 text-sm text-gray-600">
                The company identifies itself as an insured and
                licensed cleaning service provider.
              </p>
            </div>
          </div>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1200&q=85"
            alt="Professional cleaning equipment and supplies"
            className="h-[400px] w-full rounded-2xl object-cover shadow-xl md:h-[500px]"
          />
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="bg-slate-50 px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="font-semibold uppercase tracking-widest text-blue-600">
              Our Direction
            </p>

            <h2 className="mt-4 text-3xl font-bold text-[#102B4E] md:text-4xl">
              Our Mission & Vision
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl bg-white p-9 shadow-sm">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <Target size={30} />
              </div>

              <h3 className="text-2xl font-bold text-[#102B4E]">
                Our Mission
              </h3>

              <p className="mt-4 leading-8 text-gray-600">
                To provide dependable residential and commercial
                cleaning services that help customers maintain
                clean, comfortable and welcoming environments.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-9 shadow-sm">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <Eye size={30} />
              </div>

              <h3 className="text-2xl font-bold text-[#102B4E]">
                Our Vision
              </h3>

              <p className="mt-4 leading-8 text-gray-600">
                To become a trusted cleaning services provider
                recognised for professionalism, dependable service
                and commitment to customer satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-semibold uppercase tracking-widest text-blue-600">
            What Guides Us
          </p>

          <h2 className="mt-4 text-3xl font-bold text-[#102B4E] md:text-4xl">
            Our Commitment to Customers
          </h2>

          <p className="mt-5 leading-8 text-gray-600">
            We focus on the principles that guide how we approach
            our cleaning services and customer relationships.
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 p-8">
            <ShieldCheck className="text-blue-600" size={36} />
            <h3 className="mt-5 text-xl font-bold text-[#102B4E]">
              Professionalism
            </h3>
            <p className="mt-3 leading-7 text-gray-600">
              Maintaining a professional approach in our services
              and customer interactions.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 p-8">
            <HeartHandshake className="text-blue-600" size={36} />
            <h3 className="mt-5 text-xl font-bold text-[#102B4E]">
              Customer Care
            </h3>
            <p className="mt-3 leading-7 text-gray-600">
              Listening to customer needs and working towards
              satisfactory service experiences.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 p-8">
            <Sparkles className="text-blue-600" size={36} />
            <h3 className="mt-5 text-xl font-bold text-[#102B4E]">
              Quality Focus
            </h3>
            <p className="mt-3 leading-7 text-gray-600">
              Paying attention to cleaning requirements and
              the details of each service.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICE LOCATION */}
      <section className="bg-slate-50 px-5 py-16">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 text-center">
          <MapPin size={38} className="text-blue-600" />

          <h2 className="text-3xl font-bold text-[#102B4E]">
            Proudly Serving Omaha and Surrounding Areas
          </h2>

          <p className="max-w-2xl leading-8 text-gray-600">
            Our business is based at 9017 Nina Street,
            Omaha, NE 68124, USA.
          </p>

          <div className="flex items-center gap-2 text-sm font-semibold text-green-700">
            <CheckCircle2 size={18} />
            Insured & Licensed Business
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-[#102B4E] px-5 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold md:text-4xl">
            Let Us Help You Maintain a Cleaner Space
          </h2>

          <p className="mt-5 leading-8 text-blue-100">
            Get in touch with GLOBAL BUSINESS OFFICE, LLC
            to discuss your residential or commercial cleaning needs.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-8 py-4 font-bold text-[#102B4E] transition hover:bg-blue-100"
          >
            Contact Our Team
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </div>
  )
}
