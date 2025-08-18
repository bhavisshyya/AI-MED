import React from 'react'
import HistoryList from './_components/HistoryList'
import { Button } from '@/components/ui/button'
import DoctorsList from './_components/DoctorsList'
import AddNewSessionDialog from './_components/AddNewSessionDialog'

function Dashboard() {
  return (
    <div className="">
    <div className='flex justify-between items-center'>
        <h2 className='font-bold text-2xl' >My Dashboard</h2>
        <AddNewSessionDialog/>
    </div>
    <HistoryList/>
    <DoctorsList/>
    </div>
  )
}

export default Dashboard