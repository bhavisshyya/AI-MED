import React from 'react'
import { DoctorAgent } from './DoctorAgentCard'
import Image from 'next/image'

type props = {
  doctorAgent : DoctorAgent,
  setSelectedDoctor : any,
  selectedDoctor : DoctorAgent
}

const SuggestedDoctorCard = ({doctorAgent, setSelectedDoctor , selectedDoctor} : props) => {
  return (
    <div className={`flex flex-col items-center content-center border rounded-2xl shadow p-4 hover:border-blue-500 cursor-pointer ${selectedDoctor?.id == doctorAgent.id && 'border-blue-500'}`} onClick={()=> setSelectedDoctor(doctorAgent)}>
        <Image src={doctorAgent.image} alt='img' className='w-[50px] h-[50px] rounded-4xl  object-cover' width={70} height={70}/>
        <h2 className='font-bold text-center' > {doctorAgent.specialist }</h2>
        <p className='text-xs text-center line-clamp-2'>{doctorAgent.description} </p>
        {/* <AddNewSessionDialog/> */}
    </div>
  )
}

export default SuggestedDoctorCard