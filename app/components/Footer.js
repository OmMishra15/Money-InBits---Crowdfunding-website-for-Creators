import React from 'react'

const Footer = () => {
  const year = new Date().getFullYear()
  return (
    <footer className='bg-blue-950 flex justify-center items-center text-white px-5 h-16'>
      Copyright &copy; {year} Money-InBits - All Rights Reserved
    </footer>
  )
}

export default Footer
