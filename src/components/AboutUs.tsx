import React from "react";

export default function AboutUs() {
  return (
    <div className="w-full min-h-screen bg-slate-900 flex items-center justify-center py-16 px-4">

      <div
        className="
          max-w-6xl w-full 
          bg-white/10 backdrop-blur-xl 
          border border-white/20 
          shadow-2xl 
          rounded-3xl 
          p-10 
          text-white
        "
      >

        {/* Header */}
        <h1 className="text-4xl font-bold text-center mb-10 text-amber-400">
          About Houshyari Clothing Store
        </h1>

        {/* Body Container */}
        <div className="flex flex-col md:flex-row gap-10">

          {/* LEFT SIDE – INFO */}
          <div className="md:w-1/2 space-y-6">

            <h2 className="text-2xl font-semibold text-amber-300">
              A Story of 30 Years
            </h2>

            <p className="text-lg leading-relaxed text-gray-200">
              Houshyari Clothing Store has been one of the most trusted names in
              children's clothing for over <span className="text-amber-400 font-semibold">30 years</span>.
              We provide high-quality, comfortable, and stylish clothes for kids of all ages.
              Our store also offers a limited but premium selection of adults’ clothing.
            </p>

            <p className="text-lg text-gray-200 leading-relaxed">
              Our mission has always been simple:  
              <span className="text-amber-400 font-semibold">Quality, Comfort, and Trust</span>.  
              Generations of families have chosen our shop, and we proudly continue to serve the community.
            </p>

            {/* Hours */}
            <div>
              <h3 className="text-xl font-semibold text-amber-300 mb-2">
                Opening Hours
              </h3>

              <ul className="text-gray-200 space-y-1">
                <li>🕙 Morning: <span className="text-amber-400">10:00 - 13:00</span></li>
                <li>🕔 Afternoon: <span className="text-amber-400">17:00 - 21:30</span></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-xl font-semibold text-amber-300 mb-2">
                Contact Us
              </h3>

              <ul className="text-gray-200 space-y-1">
                <li>📞 <strong className="text-amber-400">Phone:</strong>  — (add your shop phone)</li>

                <li>
                  📸 <strong className="text-amber-400">Instagram:</strong>{" "}
                  <a
                    href="https://www.instagram.com/houshyarishop.ir?igsh=MjVkZjJoNXc1NXUx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-amber-300"
                  >
                    @houshyarishop.ir
                  </a>
                </li>
              </ul>
            </div>

          </div>

          {/* RIGHT SIDE — MAP */}
          <div className="md:w-1/2 h-80 rounded-2xl overflow-hidden border border-white/20 shadow-xl">
            <iframe
              title="Store Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d202.38292077065867!2d51.068677242110496!3d35.747689699763264!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f8ded4e321bb8e3%3A0xae75c6b41ac76c03!2sHoushyari%20Clothing%20Store!5e0!3m2!1sen!2suk!4v1763802056711!5m2!1sen!2suk"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

        </div>
      </div>
    </div>
  );
}
