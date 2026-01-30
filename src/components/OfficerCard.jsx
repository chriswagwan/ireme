import React from 'react'

function OfficerCard({ image, name, title, description, email, phone }) {
    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 group">
            <div className="relative h-80 overflow-hidden bg-gray-200">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
            </div>
            <div className="p-6">
                <h3 className="text-2xl font-bold text-slate-900 mb-1">{name}</h3>
                <p className="text-orange-500 font-semibold mb-4">{title}</p>
                <p className="text-gray-600 mb-4 min-h-[4rem]">{description}</p>

                <div className="space-y-2 border-t pt-4">
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                        <svg className="w-4 h-4 text-orange-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <a href={`mailto:${email}`} className="hover:text-orange-500 transition-colors truncate">
                            {email}
                        </a>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                        <svg className="w-4 h-4 text-orange-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <a href={`tel:${phone}`} className="hover:text-orange-500 transition-colors">
                            {phone}
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default OfficerCard
