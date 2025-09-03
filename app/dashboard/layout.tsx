import React from 'react'

const Layout = ({children}:{children:React.ReactNode}) => {
  return (
    <div className='text-3xl'>
      Dashboard layout {children}
    </div>
  )
}

export default Layout
