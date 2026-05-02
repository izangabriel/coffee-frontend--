import React from 'react'
import FieldError from './FieldError';

const InputField = ({ label, error, children }) => (
    <div className="flex flex-col gap-1">
        <label className="text-xs uppercase tracking-widest text-stone-400 pl-1">
            {label}
        </label>
        {children}
        <FieldError message={error} />
    </div>
);

export default InputField