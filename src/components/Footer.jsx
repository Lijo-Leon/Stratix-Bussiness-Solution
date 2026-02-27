import React from 'react'

function Footer() {
  return (
    <footer className="w-full bg-black border-t border-white/20 
      px-6 py-16 
      md:px-12 
      lg:px-20 lg:py-20
      relative lg:fixed lg:bottom-0 lg:-z-10">

      {/* Top Section */}
      <div className="flex flex-col gap-16 
        lg:flex-row lg:justify-between 
        border-b border-white/20 pb-12">

        {/* Brand */}
        <div className="w-full lg:w-[35%] text-center lg:text-left">
          <h1 className="text-white text-[28px] font0 font-semibold tracking-wide">
            STRATIX
          </h1>
          <p className="text-white/60 font2 text-[16px] mt-5 leading-7">
            Delivering strategic clarity, sustainable growth, and measurable
            impact through tailored consulting and financial solutions.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-12 
          md:flex-row md:justify-center md:gap-20 
          text-center lg:text-left">

          {/* Company */}
          <div className="flex flex-col gap-4">
            <h1 className="text-white font0 font-semibold uppercase tracking-wide">
              Company
            </h1>
            <ul className="text-white/60 font2 flex flex-col gap-2">
              <li className="hover:text-white cursor-pointer">About Us</li>
              <li className="hover:text-white cursor-pointer">Our Services</li>
              <li className="hover:text-white cursor-pointer">Team</li>
              <li className="hover:text-white cursor-pointer">Careers</li>
            </ul>
          </div>

          {/* Services */}
          <div className="flex flex-col gap-4">
            <h1 className="text-white font0 font-semibold uppercase tracking-wide">
              Services
            </h1>
            <ul className="text-white/60 font2 flex flex-col gap-2">
              <li className="hover:text-white cursor-pointer">Business Consulting</li>
              <li className="hover:text-white cursor-pointer">Growth Strategy</li>
              <li className="hover:text-white cursor-pointer">Marketing Strategy</li>
              <li className="hover:text-white cursor-pointer">Financial Planning</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h1 className="text-white font0 font-semibold uppercase tracking-wide">
              Contact
            </h1>
            <ul className="text-white/60 font2 flex flex-col gap-2">
              <li>stratix@hello.com</li>
              <li>+91 9897676767</li>
              <li>Kochi, Kerala, India</li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col gap-4 mt-10 
        md:flex-row md:justify-between md:items-center 
        text-center md:text-left">

        <h1 className="text-white/50 font2 text-[14px]">
          © {new Date().getFullYear()} Stratix. All rights reserved.
        </h1>

        <div className="flex justify-center md:justify-end gap-6 text-white/60 font2 text-[14px]">
          <span className="hover:text-white cursor-pointer">Privacy Policy</span>
          <span className="hover:text-white cursor-pointer">Terms of Service</span>
        </div>
      </div>

    </footer>
  )
}

export default Footer
