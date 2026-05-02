import React from 'react'

const LoadingSkeleton = () => {
    return (
        <div className="min-h-screen bg-stone-50 flex items-start justify-center px-6 py-12">
            <div className="w-full max-w-2xl animate-pulse">
                <div className="h-4 w-16 bg-stone-200 rounded-full mb-6" />
                <div className="h-3 w-24 bg-stone-200 rounded-full mb-2" />
                <div className="h-7 w-48 bg-stone-200 rounded-full mb-8" />
                <div className="bg-white rounded-3xl border border-stone-100 px-8 py-10 space-y-6">
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className="space-y-2">
                            <div className="h-2.5 w-24 bg-stone-100 rounded-full" />
                            <div className="h-11 bg-stone-100 rounded-xl" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default LoadingSkeleton