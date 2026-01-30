import React from 'react'

function ServiceCard({ icon, title, description }) {
    return (
        <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-orange-500 group">
            <div className="text-orange-500 mb-6 group-hover:scale-110 transition-transform duration-300">
                {icon}
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">{title}</h3>
            <p className="text-gray-600 leading-relaxed">{description}</p>
            <div className="mt-6 pt-6 border-t border-gray-200">
                <button className="text-orange-500 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                    Learn More
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>
        </div>
    )
}

export default ServiceCard
