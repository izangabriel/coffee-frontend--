import React from 'react'

const LoadingSkeleton = () => {
    return (
        <div className="flex-1 p-6 space-y-5">
            {[...Array(3)].map((_, i) => (
                <div key={i} className="flex gap-4 animate-pulse">
                    <div className="w-20 h-20 rounded-2xl bg-gray-100 shrink-0" />
                    <div className="flex-1 space-y-2 py-1">
                        <div className="h-3 bg-gray-100 rounded-full w-3/4" />
                        <div className="h-3 bg-gray-100 rounded-full w-1/2" />
                        <div className="h-6 bg-gray-100 rounded-full w-24 mt-3" />
                    </div>
                </div>
            ))}
        </div>
    )
}

export default LoadingSkeleton