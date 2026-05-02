import React from 'react'
import FieldError from './FieldError'

const InputField = ({ id, label, type = "text", value, onChange, onBlur, error, autoComplete }) => {
    return (
        <div className="flex flex-col gap-1">
            <label htmlFor={id} className="text-xs tracking-widest uppercase text-gray-400 pl-1">
                {label}
            </label>
            <input
                id={id}
                type={type}
                value={value}
                onChange={onChange}
                onBlur={onBlur}
                autoComplete={autoComplete}
                className={`
                w-full border rounded-xl px-4 py-3 text-sm bg-white outline-none
                transition-all duration-200 placeholder:text-gray-300
                ${error
                        ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                        : "border-gray-200 focus:border-gray-900 focus:ring-2 focus:ring-gray-100"
                    }
            `}
            />
            <FieldError message={error} />
        </div>
    )
}

export default InputField