'use client'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import AddNewSessionDialog from './AddNewSessionDialog'
import axios from 'axios'
import HistoryTable from './HistoryTable'
import { SessionDetail } from '../medical-agent/[sessionId]/page'

const HistoryList = () => {
    const [historyList , setHistoryList] = useState<SessionDetail[]>([])

    useEffect(()=>{
      GetHistoryList()
    }, [])
    

    const GetHistoryList = async()=>{
        const res = await axios.get('/api/session-chat?sessionId=all')
        console.log("respone" , res.data);
        setHistoryList(res.data)
    }
  return (
    <div className='mt-10'>
        {
            historyList.length == 0 ? 
                <div className='flex items-center justify-center flex-col p-5 border border border-dashed rounded-2xl border-2'>
                    <Image src={'/medical-assistance.png'} width={150} height={150} alt='empty'/>
                    <h2 className='font-bold text-xl mt-5'>No Recent Consultation</h2>
                    <AddNewSessionDialog/>
                </div>
                :
                <div className="">
                    <HistoryTable historyList={historyList}/>
                </div>
        }
    </div>
  )
}

export default HistoryList