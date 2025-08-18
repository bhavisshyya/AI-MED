import React from 'react'
import AppHeader from './_components/AppHeader';

function DashboardLayout({
    children,
}:Readonly<{
    children : React.ReactNode;
}>) {
  return (
    <div>
        <AppHeader/>
        <div className="display py-5 px-10">
            {children}
        </div>
    </div>
  )
}

export default DashboardLayout