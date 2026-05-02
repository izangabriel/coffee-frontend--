const SkeletonCard = () => (
    <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden animate-pulse">
        <div className="h-36 bg-white/5 m-4 rounded-xl" />
        <div className="px-4 pb-4 space-y-2">
            <div className="h-2 bg-white/10 rounded-full w-1/3" />
            <div className="h-3 bg-white/10 rounded-full w-3/4" />
            <div className="h-3 bg-white/10 rounded-full w-1/2 mt-1" />
        </div>
    </div>
);

export default SkeletonCard;