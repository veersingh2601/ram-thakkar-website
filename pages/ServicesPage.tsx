import React from 'react';
import { Link } from 'react-router-dom';
import { services } from '../constants';
import { Service } from '../types';

import incorporationImg from "../assets/rm-img-2.png";
import complianceImg from "../assets/rm-img-3.png";
import representationImg from "../assets/rm-img-4.png";
import shareCapitalImg from "../assets/rm-img-5.png";
import intellectualPropertyImg from "../assets/rm-img-6.png";
import legalAdvisoryImg from "../assets/rm-img-7.png";

/* Image Mapping */
const serviceImages: Record<string, string> = {
  "Incorporation": incorporationImg,
  "Compliance": complianceImg,
  "Insolvency Professional": representationImg,
  "Share Capital": shareCapitalImg,
  "Intellectual Property": intellectualPropertyImg,
  "Legal Advisory": legalAdvisoryImg,
};

const ServiceDetailCard: React.FC<{ service: Service; index: number }> = ({ service, index }) => {
  const isReversed = index % 2 !== 0;

  return (
    <div className={`flex flex-col ${isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-10 lg:gap-16`}>
      
      {/* Text Content */}
      <div className="flex-1 w-full">
        <div className="p-8 lg:p-12 rounded-3xl bg-white border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300">
          
          <div className="flex items-center gap-5 mb-8">
            <div className="size-16 shrink-0 rounded-2xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shadow-sm">
              <span className="material-symbols-outlined text-[32px]">
                {service.icon}
              </span>
            </div>
            <h3 className="text-3xl font-black text-secondary tracking-tight">
              {service.title}
            </h3>
          </div>

          <p className="text-gray-500 font-medium mb-8 leading-relaxed text-lg">
            {service.description}
          </p>

          <ul className="space-y-4 mb-10">
            {service.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3 text-gray-700 font-medium">
                <span className="material-symbols-outlined text-primary bg-primary/10 rounded-full p-0.5 text-base mt-0.5">
                  check
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <Link 
            to="/schedule" 
            state={{ selectedServiceTitle: service.title }}
            className="inline-flex justify-center items-center gap-2 bg-secondary text-white font-black py-4 px-8 rounded-full text-base hover:brightness-110 transition-all border-b-[4px] border-black/40 active:border-b-0 active:translate-y-[4px] shadow-lg shadow-secondary/20"
          >
            <span className="material-symbols-outlined text-[20px]">calendar_month</span>
            Book a Meeting
          </Link>

        </div>
      </div>

      {/* Image */}
      <div className="flex-1 w-full relative group">
        <div className="relative rounded-3xl overflow-hidden shadow-[0_10px_40px_rgb(0,0,0,0.08)] border-4 border-white aspect-[4/3] transform transition-transform group-hover:scale-[1.02] duration-500">
          <img
            src={serviceImages[service.title] || incorporationImg}
            alt={service.title}
            className="object-cover w-full h-full"
          />
          {/* Subtle overlay to make it look premium */}
          <div className="absolute inset-0 bg-gradient-to-tr from-secondary/30 via-transparent to-transparent opacity-60"></div>
        </div>
      </div>

    </div>
  );
};

const ServicesPage: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      
      {/* Hero Section (Matching Home and Contact pages) */}
      <section className="relative pt-40 pb-24 bg-secondary overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-5 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight mb-6 drop-shadow-md">
            Our Corporate Services
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto font-medium leading-relaxed">
            We provide a comprehensive suite of services to ensure your business remains compliant, protected, and positioned for sustainable growth.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="relative z-20 pt-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-24">
          {services.map((service, index) => (
            <ServiceDetailCard
              key={service.title}
              service={service}
              index={index}
            />
          ))}
        </div>
      </section>

    </div>
  );
};

export default ServicesPage;