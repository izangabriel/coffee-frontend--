import React from 'react'

const SkeletonCard = () => {
    return (
        <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden animate-pulse">
            <div className="w-full h-52 bg-stone-100" />
            <div className="p-5 space-y-3">
                <div className="h-2.5 bg-stone-100 rounded-full w-1/3" />
                <div className="h-3 bg-stone-100 rounded-full w-3/4" />
                <div className="h-4 bg-stone-100 rounded-full w-1/2" />
                <div className="h-9 bg-stone-100 rounded-full mt-2" />
            </div>
        </div>
    )
}

export default SkeletonCard