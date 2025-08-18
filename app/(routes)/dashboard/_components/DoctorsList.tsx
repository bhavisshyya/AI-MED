import { AIDoctorAgents } from '@/shared/list'
import React from 'react'
import DoctorAgentCard from './DoctorAgentCard'

const DoctorsList = () => {
  return (
    <div className='mt-10'>
        <h2 className='font-bold text-xl'>AI Specialist Doctors</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-5">
            {
            AIDoctorAgents.map((doctor , idx)=> (
                <div className="" key={idx}>
                    <DoctorAgentCard doctorAgent={doctor} />
                </div>
            ))
            }
        </div>
    </div>
  )
}

export default DoctorsList