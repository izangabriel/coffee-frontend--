import React from 'react'

const HamburgerIcon = ({ open }) => {
    return (
        <span className="flex flex-col gap-[5px] w-5">
            <span
                className={`h-px bg-black transition-all duration-300 origin-center ${open ? "rotate-45 translate-y-[7px]" : ""}`}
            />
            <span
                className={`h-px bg-black transition-all duration-300 ${open ? "opacity-0 scale-x-0" : ""}`}
            />
            <span
                className={`h-px bg-black transition-all duration-300 origin-center ${open ? "-rotate-45 -translate-y-[7px]" : ""}`}
            />
        </span>
    )
}

export default HamburgerIcon