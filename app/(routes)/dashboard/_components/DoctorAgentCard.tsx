import { Button } from '@/components/ui/button'
import { IconArrowRight } from '@tabler/icons-react'
import Image from 'next/image'
import React from 'react'
import AddNewSessionDialog from './AddNewSessionDialog'
export type DoctorAgent = {
    id: number,
    specialist: string,
    description:string,
    image: string,
    agentPrompt:string,
    voiceId: string,
    subscriptionRequired: boolean,
}
type props = {
    doctorAgent :  DoctorAgent
}
const DoctorAgentCard = ({doctorAgent} : props) => {


  return (
    <div className="">
        <Image src={doctorAgent.image} alt='img' className='w-full h-[250px] object-cover border rounded-xl ' width={200} height={300}/>
        <h2 className='font-bold text-lg'> {doctorAgent.specialist }</h2>
        <p className='line-clamp-2 text-sm text-gray-500'>{doctorAgent.description} </p>
        <AddNewSessionDialog/>
    </div>
  )
}

export default DoctorAgentCard