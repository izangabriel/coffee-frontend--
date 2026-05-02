import React from 'react'

const FieldError = ({ message }) =>
    message ? (
        <p role="alert" className="text-[11px] text-red-500 mt-1 pl-1 animate-fade-in">
            {message}
        </p>
    ) : null;

export default FieldError