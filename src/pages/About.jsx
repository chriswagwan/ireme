import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import OfficerCard from '../components/OfficerCard'

function About() {
    const officers = [
        {
            image: '/images/ceo_profile_1769780199181.png',
            name: 'Jean Baptiste Ndayisenga',
            title: 'Chief Executive Officer (CEO)',
            description: 'With over 20 years in civil engineering and construction management, Jean leads IREME with a vision for excellence and innovation.',
            email: 'jb.ndayisenga@ireme.rw',
            phone: '+250 788 XXX XXX'
        },
        {
            image: '/images/accountant_profile_1769780221219.png',
            name: 'Grace Umutoni',
            title: 'Chief Accountant',
            description: 'A certified public accountant with 12 years of experience in financial management and strategic planning for construction firms.',
            email: 'g.umutoni@ireme.rw',
            phone: '+250 788 XXX XXX'
        },
        {
            image: '/images/civil_advisor_profile_1769780247756.png',
            name: 'Emmanuel Habimana',
            title: 'Technical Advisor – Civil Works',
            description: 'Seasoned civil engineer specializing in building construction, structural design, and quality assurance across diverse projects.',
            email: 'e.habimana@ireme.rw',
            phone: '+250 788 XXX XXX'
        },
        {
            image: '/images/civil_advisor_profile_1769780247756.png',
            name: 'Patrick Mugabo',
            title: 'Technical Advisor – Infrastructure / Roads',
            description: 'Expert in road infrastructure with 18 years of experience in highway design, construction supervision, and project delivery.',
            email: 'p.mugabo@ireme.rw',
            phone: '+250 788 XXX XXX'
        }
    ]

    const values = [
        {
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
            ),
            title: 'Quality Assurance',
            description: 'We maintain the highest standards in every project through rigorous quality control and testing procedures.'
        },
        {
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
            ),
            title: 'Safety First',
            description: 'We prioritize safety at every stage, ensuring a secure working environment for our team and stakeholders.'
        },
        {
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            ),
            title: 'Innovation',
            description: 'We embrace modern construction technologies and sustainable building practices for better outcomes.'
        },
        {
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            title: 'Timely Delivery',
            description: 'Our proven project management ensures on-time completion without compromising quality or safety.'
        }
    ]

    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
                <div className="absolute inset-0 bg-black opacity-50"></div>
                <div className="absolute inset-0" style={{
                    backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'
                }}></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">About IREME</h1>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        Building Rwanda's infrastructure with integrity, expertise, and commitment to excellence since 2009
                    </p>
                </div>
            </section>

            {/* Company Overview */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                                Who We Are
                            </h2>
                            <div className="space-y-4 text-lg text-gray-700">
                                <p>
                                    IREME is a leading civil works and infrastructure development company based in Rwanda,
                                    specializing in building construction, road infrastructure, civil consultancy, and
                                    comprehensive renovation projects.
                                </p>
                                <p>
                                    Founded in 2009, we have grown to become one of the most trusted names in Rwanda's
                                    construction industry, delivering over 200 successful projects for government bodies,
                                    private clients, and corporate partners.
                                </p>
                                <p>
                                    Our multidisciplinary team combines engineering expertise with project management
                                    excellence to deliver infrastructure solutions that stand the test of time.
                                </p>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                                <img
                                    src="/images/building_construction_1769778541463.png"
                                    alt="Construction site"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-6 -left-6 bg-orange-500 text-white p-8 rounded-xl shadow-xl">
                                <div className="text-5xl font-bold">15+</div>
                                <div className="text-lg">Years of Excellence</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Mission */}
                        <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-orange-500">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="bg-orange-100 p-3 rounded-lg">
                                    <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                </div>
                                <h2 className="text-3xl font-bold text-slate-900">Our Mission</h2>
                            </div>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                To deliver world-class civil engineering and infrastructure solutions that exceed client
                                expectations while contributing to Rwanda's sustainable development. We are committed to
                                excellence, safety, and innovation in every project we undertake.
                            </p>
                        </div>

                        {/* Vision */}
                        <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-slate-900">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="bg-slate-100 p-3 rounded-lg">
                                    <svg className="w-8 h-8 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                </div>
                                <h2 className="text-3xl font-bold text-slate-900">Our Vision</h2>
                            </div>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                To be East Africa's most trusted and innovative civil works company, recognized for our
                                commitment to quality, sustainability, and transforming communities through exceptional
                                infrastructure development.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                            Our Core Values
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            The principles that guide everything we do
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
                            <div
                                key={index}
                                className="text-center group"
                            >
                                <div className="bg-orange-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                                    {value.icon}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h3>
                                <p className="text-gray-600">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Leadership Team */}
            <section className="py-20 bg-slate-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Our Leadership Team
                        </h2>
                        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                            Meet the experienced professionals driving IREME's success
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {officers.map((officer, index) => (
                            <OfficerCard key={index} {...officer} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 bg-orange-500 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-5xl font-bold mb-2">200+</div>
                            <div className="text-lg text-orange-100">Projects Completed</div>
                        </div>
                        <div>
                            <div className="text-5xl font-bold mb-2">15+</div>
                            <div className="text-lg text-orange-100">Years Experience</div>
                        </div>
                        <div>
                            <div className="text-5xl font-bold mb-2">50+</div>
                            <div className="text-lg text-orange-100">Expert Team</div>
                        </div>
                        <div>
                            <div className="text-5xl font-bold mb-2">100%</div>
                            <div className="text-lg text-orange-100">Client Satisfaction</div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}

export default About
