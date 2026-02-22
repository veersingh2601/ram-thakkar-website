
import React from 'react';
import { NavLink } from 'react-router-dom';

const TermsOfServicePage: React.FC = () => {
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
                            <h1 className="text-3xl md:text-4xl font-extrabold text-secondary tracking-tight mb-4">Terms of Service</h1>
                        
                        </div>
                        <div className="prose prose-blue max-w-none">
                            <p className="text-lg leading-relaxed text-text-muted mb-8">
                                Welcome to <strong className="text-secondary">Ram Thakkar & Associates</strong>. These Terms of Service ("Terms") govern your use of our website and the services we offer. By accessing our website or engaging our services, you agree to be bound by these Terms.
                            </p>
                            <div className="space-y-12">
                                <section>
                                    <h2 className="flex items-center gap-3 text-2xl font-bold text-secondary mb-4">
                                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-bold">1</span> Scope of Services
                                    </h2>
                                    <p className="text-text-muted mb-4 leading-relaxed">Our firm provides corporate secretarial, legal advisory, and compliance services as detailed on our website. The specific scope of services for each client will be defined in a formal engagement letter.</p>
                                </section>
                                <hr className="border-gray-100" />
                                <section>
                                    <h2 className="flex items-center gap-3 text-2xl font-bold text-secondary mb-4">
                                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-bold">2</span> Client Obligations
                                    </h2>
                                    <p className="text-text-muted mb-4 leading-relaxed">Clients are responsible for providing accurate and complete information in a timely manner. Our firm is not liable for any penalties or damages resulting from inaccurate or incomplete information provided by the client.</p>
                                </section>
                                 <hr className="border-gray-100" />
                                <section>
                                    <h2 className="flex items-center gap-3 text-2xl font-bold text-secondary mb-4">
                                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-bold">3</span> Limitation of Liability
                                    </h2>
                                    <p className="text-text-muted mb-4 leading-relaxed">Our liability is limited to the extent of the professional fees paid for the specific service from which the claim arises. We are not liable for any indirect or consequential damages.</p>
                                </section>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default TermsOfServicePage;
