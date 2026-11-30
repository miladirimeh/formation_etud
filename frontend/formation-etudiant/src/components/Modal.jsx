import React from 'react'
export default function ({children, onClose}) {
  return (
    <>
    <div onClick={onClose}> </div>
        <dialog open>
        {children}
        </dialog>
     </>
  )
}
