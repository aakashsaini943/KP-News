import React from 'react'

const Wrapper = ({children}) => {
  return (
    <div key={children} className='w-full m-auto place-items-center'>
      {children}
    </div>
  )
}

export default Wrapper