import React from 'react'

const SkeletonRow = () => {
    return (
        <div className="bg-white rounded-2xl border border-stone-100 p-5 animate-pulse flex flex-col gap-3">
            <div className="flex justify-between">
                <div className="h-3 bg-stone-100 rounded-full w-1/3" />
                <div className="h-5 bg-stone-100 rounded-full w-20" />
            </div>
            <div className="h-3 bg-stone-100 rounded-full w-1/2" />
            <div className="h-3 bg-stone-100 rounded-full w-1/4" />
        </div>
    )
}

export default SkeletonRow