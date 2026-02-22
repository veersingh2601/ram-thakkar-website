
import React from 'react';
import { teamMembers } from '../constants';
import { TeamMember } from '../types';

const TeamMemberCard: React.FC<{ member: TeamMember }> = ({ member }) => (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col">
        <div className="aspect-[4/3] w-full bg-slate-200 relative overflow-hidden">
            <img alt={`Professional headshot of ${member.name}`} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" src={member.image} />
        </div>
        <div className="p-6 flex flex-col flex-1">
            <div className="flex justify-between items-start mb-2">
                <div>
                    <h3 className="text-xl font-bold text-secondary">{member.name}</h3>
                    <p className="text-primary font-medium text-sm">{member.role}</p>
                </div>
                <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-[#0077b5] transition-colors">
                    <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 21.227.792 22 1.771 22h20.451C23.2 22 24 21.227 24 20.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path></svg>
                </a>
            </div>
            <p className="text-slate-500 text-sm mt-4 leading-relaxed flex-grow">
                {member.description}
            </p>
        </div>
    </div>
);


const AboutPage: React.FC = () => {
    return (
        <div className="bg-background-light">
             <section className="relative bg-white py-20 px-6 md:px-20 lg:px-40 overflow-hidden">
                <div className="absolute inset-0 z-0 bg-slate-50">
                    <div className="absolute right-0 top-0 h-full w-1/3 bg-slate-100/50 skew-x-12"></div>
                </div>
                <div className="relative z-10 max-w-4xl mx-auto text-center md:text-left md:mx-0">
                    <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4 border border-primary/20">
                        Who We Are
                    </span>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-secondary leading-tight mb-6">
                        Bridging Regulatory Compliance with Business Growth
                    </h1>
                    <p className="text-lg md:text-xl text-text-muted max-w-2xl leading-relaxed mb-8">
                        Since our inception, Ram Thakkar & Associates has been a beacon of reliability in corporate consulting. We simplify complex regulations so you can focus on building your legacy.
                    </p>
                </div>
            </section>
            
            <section className="bg-white py-16 px-6 md:px-20 lg:px-40">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <div>
                                <h2 className="text-3xl font-bold text-secondary mb-4">Our Firm Profile</h2>
                                <p className="text-text-muted leading-relaxed mb-4">
                                    Established with a vision to provide comprehensive corporate legal solutions, Ram Thakkar & Associates has grown into a trusted partner for businesses across diverse sectors. Our firm specializes in Company Law, Secretarial Standards, and Corporate Governance.
                                </p>
                                <p className="text-text-muted leading-relaxed">
                                    We believe in proactive compliance management. Rather than just meeting requirements, we help structure your business for resilience and scalability. Our team combines deep legal expertise with practical business acumen.
                                </p>
                            </div>
                        </div>
                         <div className="relative h-full min-h-[400px] w-full rounded-2xl overflow-hidden shadow-2xl shadow-slate-200">
                             <img src="https://picsum.photos/seed/boardroom/800/600" className="absolute inset-0 w-full h-full object-cover" alt="Modern corporate office interior" />
                            <div className="absolute inset-0 bg-secondary/40 mix-blend-multiply"></div>
                            <div className="absolute bottom-0 left-0 p-8 w-full bg-gradient-to-t from-secondary/90 to-transparent">
                                <div className="flex items-center gap-4 text-white">
                                    <span className="material-symbols-outlined text-4xl text-primary">verified</span>
                                    <div>
                                        <p className="text-2xl font-bold">15+ Years</p>
                                        <p className="text-sm opacity-80">of Corporate Excellence</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            
            <section className="bg-background-off py-20 px-6 md:px-20 lg:px-40">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">Meet Our Experts</h2>
                        <p className="text-text-muted">
                            Our team is composed of dedicated professionals who bring a wealth of experience in corporate law, finance, and regulatory compliance.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {teamMembers.map((member) => <TeamMemberCard key={member.name} member={member} />)}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;
