import CompanyFacts from "../CompanyFacts";
import React from 'react';
import { Link } from 'react-router-dom';
import { services, testimonials } from '../constants';
import { Service, Testimonial } from '../types';
import heroImage from "../assets/rm-img-1.png";

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
    <div className="group p-8 rounded-3xl border border-gray-100 bg-white hover:border-primary/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 relative flex flex-col h-full">
        {/* Decorative Top Accent */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-1.5 bg-gray-100 group-hover:bg-primary rounded-b-full transition-colors duration-300"></div>
        
        <div className="size-14 rounded-2xl bg-gray-50 text-gray-400 group-hover:bg-primary/10 group-hover:text-primary flex items-center justify-center mb-6 transition-colors duration-300 border border-gray-100 shadow-sm mt-2">
            <span className="material-symbols-outlined text-[28px]">{service.icon}</span>
        </div>
        
        <div className="flex-grow">
            <h4 className="text-xl font-black text-secondary mb-3">{service.title}</h4>
            <p className="text-gray-500 font-medium mb-6 text-sm leading-relaxed">{service.description}</p>
            <ul className="space-y-3 mb-8">
                {service.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm text-gray-700 font-medium">
                        <span className="material-symbols-outlined text-primary text-base bg-primary/10 rounded-full p-0.5">check</span> 
                        <span className="mt-0.5">{feature}</span>
                    </li>
                ))}
            </ul>
        </div>
        
        <Link 
            to="/schedule" 
            state={{ selectedServiceTitle: service.title }}
            className="mt-auto w-full flex justify-center items-center gap-2 bg-secondary text-white font-black py-3.5 px-6 rounded-full text-sm hover:brightness-110 transition-all border-b-[4px] border-black/40 active:border-b-0 active:translate-y-[4px] shadow-lg shadow-secondary/20"
        >
            <span className="material-symbols-outlined text-[18px]">calendar_month</span>
            Book a Meeting
        </Link>
    </div>
);

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
    <div className="bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col h-full relative">
        <span className="absolute top-6 right-8 material-symbols-outlined text-5xl text-gray-100 rotate-180 font-serif">format_quote</span>
        
        <div className="flex items-center gap-1 text-yellow-400 mb-6 relative z-10">
            {[...Array(testimonial.stars)].map((_, i) => (
                <span key={i} className="material-symbols-outlined text-[20px] drop-shadow-sm">star</span>
            ))}
        </div>
        
        <p className="text-gray-600 mb-8 font-medium leading-relaxed flex-grow relative z-10">"{testimonial.text}"</p>
        
        <div className="flex items-center gap-4 border-t border-gray-50 pt-6 mt-auto">
            <div className="size-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/40 border-2 border-white shadow-sm flex items-center justify-center text-primary font-black text-lg">
                {testimonial.author.charAt(0)}
            </div>
            <div>
                <h5 className="text-sm font-black text-secondary">{testimonial.author}</h5>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mt-0.5">{testimonial.role}</p>
            </div>
        </div>
    </div>
);

const HomePage: React.FC = () => {
    return (
        <>
            <section className="relative pt-40 pb-32 overflow-hidden bg-secondary">
                <div className="absolute inset-0 z-0 opacity-5 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"></div>
                
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                        
                        {/* Left Content */}
                        <div className="flex-1 text-center lg:text-left">
                            <h1 className="text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.15] mb-6">
                                Expertise in Company Law, Compliance &amp; <span className="text-primary drop-shadow-[0_0_15px_rgba(var(--color-primary),0.5)]">Intellectual Property.</span>
                            </h1>

                            <p className="text-lg text-gray-300 font-medium mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                                Ram Thakkar & Associates simplifies the complexities of corporate law. We provide high-quality corporate secretarial services to ensure your business stays compliant and protected.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                <Link 
                                    to="/schedule" 
                                    className="bg-primary text-secondary font-black py-4 px-8 rounded-full text-base hover:brightness-110 transition-all border-b-[4px] border-black/30 active:border-b-0 active:translate-y-[4px] shadow-xl shadow-primary/20 inline-flex justify-center items-center gap-2"
                                >
                                    Start Incorporation
                                    <span className="material-symbols-outlined text-[20px]">rocket_launch</span>
                                </Link>
                            </div>
                        </div>

                        {/* Right Hero Image */}
                        <div className="flex-1 w-full relative">
                            <div className="relative rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-4 border-white/10 aspect-[4/3] transform transition-transform hover:scale-[1.02] duration-500">
                                <img
                                    src={heroImage}
                                    alt="Corporate Services"
                                    className="object-cover w-full h-full"
                                />
                                <div className="absolute inset-0 bg-gradient-to-tr from-secondary/60 via-secondary/20 to-transparent"></div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-24 bg-gray-50 relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-block bg-primary/10 px-4 py-1.5 rounded-full mb-4">
                            <h2 className="text-sm font-black text-primary uppercase tracking-widest">Our Expertise</h2>
                        </div>
                        <h3 className="text-4xl font-black text-secondary mb-4 tracking-tight">Comprehensive Corporate Solutions</h3>
                        <p className="text-lg font-medium text-gray-500">
                            From incorporation to strike off and IP protection, we cover all aspects of your company's secretarial needs with precision.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map(service => (
                            <ServiceCard key={service.title} service={service} />
                        ))}
                    </div>
                </div>
            </section>
            
            {/* Company Facts Section */}
            <CompanyFacts />
            
            {/* Testimonials Section */}
            <section className="py-24 bg-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-black text-secondary tracking-tight">What Our Clients Say</h2>
                        <div className="h-1.5 w-20 bg-primary mx-auto mt-6 rounded-full"></div>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {testimonials.map(testimonial => (
                            <TestimonialCard key={testimonial.author} testimonial={testimonial} />
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default HomePage;