
import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#102B4E] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <h2 className="text-xl font-bold">
            GLOBAL BUSINESS OFFICE, LLC
          </h2>
          <p className="mt-4 text-sm leading-7 text-blue-100">
            Professional residential and commercial janitorial
            and cleaning services in Omaha, Nebraska, and surrounding areas.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-bold">Quick Links</h3>
          <div className="flex flex-col gap-3 text-sm text-blue-100">
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/services">Our Services</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/contact">Contact Us</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-bold">Contact Information</h3>
          <div className="flex flex-col gap-4 text-sm text-blue-100">
            <p className="flex items-start gap-3">
              <MapPin size={18} />
              9017 Nina Street, Omaha, NE 68124, USA
            </p>
            <p className="flex items-center gap-3">
              <Phone size={18} />
              +1 (704) 412-7794
            </p>
            <p className="flex items-center gap-3 break-all">
              <Mail size={18} />
              globalbusinessoffice@gmail.com
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-blue-900 px-5 py-5 text-center text-sm text-blue-200">
        © {new Date().getFullYear()} GLOBAL BUSINESS OFFICE, LLC.
        All rights reserved.
      </div>
    </footer>
  )
}
