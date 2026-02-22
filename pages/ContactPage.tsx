import React from 'react';

const ContactPage: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen pb-24">

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 bg-secondary overflow-hidden">
        {/* Decorative pattern matching the homepage */}
        <div className="absolute inset-0 z-0 opacity-5 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"></div>
        
        <img
          src="https://picsum.photos/seed/contactus/1600/400"
          alt="Abstract office background"
          className="absolute inset-0 w-full h-full object-cover opacity-10 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/80 to-transparent"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight mb-6 drop-shadow-md">
            Get in Touch
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl font-medium leading-relaxed">
            We're here to help with your corporate compliance and legal needs.
            Reach out to us for a consultation.
          </p>
        </div>
      </section>

      {/* Contact Section - Overlap Removed, standard padding added */}
      <section className="relative z-20 pt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">

            {/* LEFT COLUMN - CONTACT INFO */}
            <div className="bg-white p-8 lg:p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 flex flex-col h-full">

              <div className="inline-block bg-primary/10 px-4 py-1.5 rounded-full mb-6 w-max">
                <h2 className="text-sm font-black text-primary uppercase tracking-widest">
                  Contact Information
                </h2>
              </div>

              <h3 className="text-3xl font-black text-secondary mb-8 tracking-tight">
                Let's Start a Conversation
              </h3>

              <div className="space-y-4 flex-grow">

                {/* LOCATION */}
                <a
                  href="https://maps.google.com/?q=Shiv+Sadan,+Plot+N+3,+S+S+Compound,+Behind+Sarkari+Bagicha,+near+Kholeshwar+Road,+Akola,+Maharashtra,+India+444001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-5 group p-5 rounded-2xl border-2 border-b-[4px] border-gray-100 bg-white hover:border-primary/50 hover:bg-gray-50/50 hover:shadow-md transition-all active:translate-y-[2px] active:border-b-2 cursor-pointer"
                >
                  <div className="size-14 shrink-0 flex items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors border border-primary/20 shadow-sm">
                    <span className="material-symbols-outlined text-[28px]">location_on</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-gray-900 group-hover:text-primary transition-colors">
                      Our Office
                    </h4>
                    <p className="text-gray-500 font-medium text-sm leading-relaxed mt-1">
                      Shiv Sadan, Plot N 3, S S Compund,<br />
                      Behind Sarkari Bagicha, near Kholeshwar Road,<br />
                      Akola, Maharashtra, India 444001.
                    </p>
                  </div>
                </a>

                {/* EMAIL */}
                <a
                  href="mailto:ramthakkar.cs@gmail.com"
                  className="flex items-center gap-5 group p-5 rounded-2xl border-2 border-b-[4px] border-gray-100 bg-white hover:border-primary/50 hover:bg-gray-50/50 hover:shadow-md transition-all active:translate-y-[2px] active:border-b-2 cursor-pointer"
                >
                  <div className="size-14 shrink-0 flex items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors border border-primary/20 shadow-sm">
                    <span className="material-symbols-outlined text-[28px]">alternate_email</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-gray-900 group-hover:text-primary transition-colors">
                      Email Us
                    </h4>
                    <p className="text-gray-500 font-medium text-sm mt-1">
                      ramthakkar.cs@gmail.com
                    </p>
                  </div>
                </a>

                {/* PHONE */}
                <a
                  href="tel:+919422161224"
                  className="flex items-center gap-5 group p-5 rounded-2xl border-2 border-b-[4px] border-gray-100 bg-white hover:border-primary/50 hover:bg-gray-50/50 hover:shadow-md transition-all active:translate-y-[2px] active:border-b-2 cursor-pointer"
                >
                  <div className="size-14 shrink-0 flex items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors border border-primary/20 shadow-sm">
                    <span className="material-symbols-outlined text-[28px]">call</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-gray-900 group-hover:text-primary transition-colors">
                      Call Us
                    </h4>
                    <p className="text-gray-500 font-medium text-sm mt-1">
                      +91 9422161224
                    </p>
                  </div>
                </a>

              </div>
            </div>

            {/* RIGHT COLUMN - GOOGLE MAP */}
            <div className="rounded-3xl overflow-hidden shadow-[0_10px_40px_rgb(0,0,0,0.08)] border-4 border-white bg-gray-200 min-h-[450px] lg:min-h-full flex flex-col relative group">
              <iframe
                src="https://maps.google.com/maps?q=Shiv%20Sadan,%20Plot%20N%203,%20S%20S%20Compound,%20Akola,%20Maharashtra&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '450px', flexGrow: 1 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Office Location Map"
                className="grayscale-[30%] group-hover:grayscale-0 transition-all duration-500"
              ></iframe>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};

export default ContactPage;