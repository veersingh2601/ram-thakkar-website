
import React from 'react';
import { NavLink } from 'react-router-dom';

const PrivacyPolicyPage: React.FC = () => {
    return (
        <div className="bg-background-off">
            <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 md:py-12">
                <div className="flex flex-col md:flex-row gap-8 lg:gap-16">
                    <aside className="w-full md:w-64 flex-shrink-0">
                        <div className="sticky top-24">
                            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 px-3">Legal Documents</h3>
                            <nav className="flex flex-col space-y-1">
                                <NavLink 
                                    to="/privacy" 
                                    className={({ isActive }) => `group flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg ${isActive ? 'bg-primary/10 text-primary' : 'text-gray-600 hover:bg-gray-50 hover:text-secondary'}`}
                                >
                                    <span className="material-symbols-outlined text-lg">policy</span> Privacy Policy
                                </NavLink>
                                <NavLink 
                                    to="/terms" 
                                    className={({ isActive }) => `group flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg ${isActive ? 'bg-primary/10 text-primary' : 'text-gray-600 hover:bg-gray-50 hover:text-secondary'}`}
                                >
                                    <span className="material-symbols-outlined text-lg">description</span> Terms of Use
                                </NavLink>
                            </nav>
                        </div>
                    </aside>
                    <main className="flex-1 min-w-0 bg-white rounded-2xl shadow-sm border border-border-light p-6 md:p-10 lg:p-12">
                        <div className="border-b border-border-light pb-8 mb-8">
                            <h1 className="text-3xl md:text-4xl font-extrabold text-secondary tracking-tight mb-4">Privacy Policy</h1>
                            
                        </div>
                        <div className="prose prose-blue max-w-none">
                            <p className="text-lg leading-relaxed text-text-muted mb-8">
                                At <strong className="text-secondary">Ram Thakkar & Associates</strong>, we are committed to protecting the privacy and confidentiality of our clients. As a Company Secretary firm, we handle sensitive corporate and personal data with the highest standards of security and discretion. This Privacy Policy outlines how we collect, use, and safeguard your information.
                            </p>
                            <div className="space-y-12">
                                <section>
                                    <h2 className="flex items-center gap-3 text-2xl font-bold text-secondary mb-4">
                                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-bold">1</span> Data Collection
                                    </h2>
                                    <p className="text-text-muted mb-4 leading-relaxed">We collect personal and corporate information necessary for providing Company Secretary services. This data is collected directly from you when you engage our services, or from public registries as required by law.</p>
                                </section>
                                <hr className="border-gray-100" />
                                <section>
                                    <h2 className="flex items-center gap-3 text-2xl font-bold text-secondary mb-4">
                                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-bold">2</span> Use of Information
                                    </h2>
                                    <p className="text-text-muted mb-4 leading-relaxed">The information we collect is strictly used for professional purposes related to regulatory compliance and corporate governance. We do not sell or rent your personal data to third parties.</p>
                                </section>
                                 <hr className="border-gray-100" />
                                <section>
                                    <div className="flex items-start gap-4 p-5 rounded-xl bg-primary/5 border border-primary/20">
                                        <span className="material-symbols-outlined text-primary text-3xl">lock</span>
                                        <div>
                                            <h2 className="text-xl font-bold text-secondary mb-2">3. Confidentiality & Security</h2>
                                            <p className="text-sm text-text-muted leading-relaxed">We implement industry-standard physical, electronic, and procedural safeguards to protect your data from unauthorized access. Our team is trained on data privacy protocols and signs non-disclosure agreements (NDAs).</p>
                                        </div>
                                    </div>
                                </section>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicyPage;
