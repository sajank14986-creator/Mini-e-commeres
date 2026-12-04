import React from 'react'
import Header from './Header'
import Footer from './Footer'
import { Outlet } from 'react-router'

export default function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Header/>
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer/>
    </div>
  )
}
