import { UserButton } from '@clerk/nextjs'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function AppHeader() {
    const menuOptions = [
        {
            id: 1,
            name:'Home',
            path:'/'
        },
        {
            id: 2,
            name:'History',
            path:'/dashboard/history'
        },
        {
            id: 3,
            name:'Pricing',
            path:'/home'
        },
        {
            id: 4,
            name:'Profile',
            path:'/home'
        },
    ]

  return (
    <div className='flex items-center justify-between p-4 shadow'>
        <div className="flex items-center" >
        <Image src={'/logo.svg'} alt='logo' width={90} height={16}/>
        <h2 className='text-xl font-bold'><span className='text-green-500'>Medi</span>Voice Agent</h2>
        </div>
        <div className="hidden md:flex gap-12 items-center">
        {menuOptions.map((el)=>( 
            <Link key={el.id} href={el.path}>
                <h2 className='hover:font-bold cursor-pointer'  >{el.name}</h2>
            </Link>
        ))}
        </div>
        <UserButton/>
    </div>
  )
}

export default AppHeader