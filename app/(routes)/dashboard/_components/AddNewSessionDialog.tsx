"use client"
import React, { useState } from 'react'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
  } from "@/components/ui/dialog"
import { Button } from '@/components/ui/button'
import { IconArrowRight } from '@tabler/icons-react'
import { Textarea } from '@/components/ui/textarea'
import { DialogClose } from '@radix-ui/react-dialog'
import { ArrowRight, Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import DoctorAgentCard, { DoctorAgent } from './DoctorAgentCard'
import SuggestedDoctorCard from './SuggestedDoctorCard'

const AddNewSessionDialog = () => {
    const [note, setNote] = useState<string>()
    const [loading, setLoading] = useState<boolean>(false);
    const [suggestedDoctors, setSuggestedDoctors] = useState<DoctorAgent[]>([])
    const [selectedDoctor, setSelectedDoctor] = useState<DoctorAgent>()

    const router = useRouter();
    const onClickNext = async()=>{
        console.log(1);
        setLoading(true);
        const result = await axios.post('/api/suggest-doctors' , {
            notes:note
        })
        // setSuggestedDoctors(result.data)
        setSuggestedDoctors(result.data.suggestedDoctors || []);
        setLoading(false);
    }
    const onStartConsultation= async()=>{

        setLoading(true);
        const result = await axios.post('/api/session-chat' , {
            notes:note,
            selectedoctor : selectedDoctor
        })

        if(result.data?.sessionId){
            // new conservation screen
            router.push('/dashboard/medical-agent/' + result.data.sessionId)
        }

        setLoading(false);

    }
  return (
    <Dialog>
        <DialogTrigger>
            <Button className='w-full mt-2 hover:cursor-pointer '> + Start Consultation <IconArrowRight/> </Button>
        </DialogTrigger>
        <DialogContent>
            <DialogHeader>
            <DialogTitle>Add Basic Details</DialogTitle>
            <DialogDescription asChild>
                {
                    suggestedDoctors.length === 0 ?
                    <div className="">
                        <h2>Add Symptoms or any other details</h2>
                        <Textarea placeholder='Add Details here ...' className='h-[200px] mt-3' onChange={(e)=> setNote(e.target.value)}/>
                    </div>
                    :
                    <div className="">
                        <h2>Select The Doctor</h2>
                    <div className='grid grid-cols-3 gap-5'>
                        {suggestedDoctors?.map((doc, idx) =>(
                            // @ts-ignore
                            <SuggestedDoctorCard doctorAgent={doc} key={idx}  setSelectedDoctor={setSelectedDoctor} selectedDoctor={selectedDoctor}/>
                        ))}
                    </div> 
                    </div>
                }
            </DialogDescription>
            </DialogHeader>
            <DialogFooter>
                <DialogClose>
                    <Button variant={'outline'} onClick={()=> {
                        setSuggestedDoctors([]);
                        setNote('');
                        setSelectedDoctor(undefined);
                    }}> Cancel </Button>
                </DialogClose>
                {suggestedDoctors.length === 0 ? 
                    <Button disabled={!note || loading} onClick={onClickNext}> 
                        Next {loading ? <Loader2 className='animate-spin' /> : <ArrowRight />}
                    </Button>
                    : 
                    <Button disabled={!selectedDoctor || loading} onClick={onStartConsultation}>
                        Start Consultation {loading ? <Loader2 className='animate-spin' /> : <ArrowRight />}
                    </Button>
                }
            </DialogFooter>
        </DialogContent>
    </Dialog>
  )
}

export default AddNewSessionDialog