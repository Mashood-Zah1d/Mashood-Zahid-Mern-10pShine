import {React,forwardRef,useId} from 'react'

const Input = forwardRef(function Input({
    label = '',
    type = 'text',
    classname='',
    ...props
}) {
    const id = useId();
    return (
        <div className='w-full'>
         {label && <label className='inline-block mb-1 pl-1' id={id}>{label}</label>}
         <input
         type={type}
         className={`${classname}`}
         ref={ref}
         {...props}
         id={id}
         />
        </div>
    )
})

export default Input