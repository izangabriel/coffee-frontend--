import React from 'react'

const SkeletonCard = () => {
    return (
        <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden animate-pulse">
            <div className="w-full h-44 bg-stone-100" />
            <div className="p-5 space-y-3">
                <div className="h-3 bg-stone-100 rounded-full w-3/4" />
                <div className="h-3 bg-stone-100 rounded-full w-full" />
                <div className="h-3 bg-stone-100 rounded-full w-1/2" />
                <div className="flex gap-2 mt-4">
                    <div className="flex-1 h-9 bg-stone-100 rounded-xl" />
                    <div className="flex-1 h-9 bg-stone-100 rounded-xl" />
                </div>
            </div>
        </div>
    )
}

export default SkeletonCard