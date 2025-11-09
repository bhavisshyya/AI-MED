// 'use client'
// import axios from 'axios'
// import { useParams } from 'next/navigation'
// import React, { use, useEffect, useRef, useState } from 'react'
// import { DoctorAgent } from '../../_components/DoctorAgentCard'
// import { Circle, Loader, PhoneCall, PhoneOff } from 'lucide-react'
// import Image from 'next/image'
// import { Button } from '@/components/ui/button'
// import Vapi from '@vapi-ai/web';
// import Provider from '@/app/provider'

// type SessionDetail ={
//   id:number,
//   notes:string,
//   sessionId:string,
//   report:JSON,
//   selectedDoctor:DoctorAgent,
//   createdOn:string,
// }

// type messages = {
//   role:string,
//   text:string
// }

// const MedicalVoiceAgent = () => {
//     const {sessionId} = useParams()
//     const [sessionDetail , setSessionDetail] = useState<SessionDetail>()
//     const [callStarted, setCallStarted] = useState<boolean>(false)
//     const [currentRole , setCurrentRole] = useState<string | null>();
//     const [liveTranscript, setLiveTranscript]  =useState<string>();
//     const [message, setMessage] = useState<messages[]>([]);
//     const [loading, setLoading ] = useState<boolean>(false)
//     // const vapi = new Vapi(process.env.NEXT_PUBLIC_VAPI_API_KEY!);
//     const vapiRef = useRef<Vapi | null>(null);

//     useEffect(() => {
//       if (!vapiRef.current) {
//         vapiRef.current = new Vapi(process.env.NEXT_PUBLIC_VAPI_API_KEY!);
//       }
//     }, []);
//     useEffect(()=>{ 
//       sessionId && GetSessionDetail()
//     },[sessionId])

//     const GetSessionDetail=async()=>{
//       const result = await axios.get('/api/session-chat?sessionId='+sessionId);
//       setSessionDetail(result.data)
//     }

//     const StartCall = ()=>{
//       try {
//         setLoading(true)
//         console.log(process.env.NEXT_PUBLIC_VAPI_VOICE_ASSISTANT_ID);
//         // vapiRef.current?.start(process.env.NEXT_PUBLIC_VAPI_VOICE_ASSISTANT_ID!);
//         // vapiRef.current?.start({
//         //   assistantId: process.env.NEXT_PUBLIC_VAPI_VOICE_ASSISTANT_ID!,
//         // });
//         const VapiAgentConfig = {
//           name : 'AI Medical Doctor Voice Agent',
//           firstMessage : "Hi there! I'm your AI Medical Assistant. I'm here to help you with any health question and concerns you might have today. How are you feeling? ",
//           transcriber :{
//             provider : 'assembly-ai',
//             language: 'en'
//           },
//           voice :{
//             provider : 'playht',
//             voiceId:sessionDetail?.selectedDoctor?.voiceId
//           },
//           model:{
//             provider : 'openai',
//             model:'gpt-4',
//             messages:[
//               {
//                 role:'system',
//                 content:sessionDetail?.selectedDoctor?.agentPrompt
//               }
//             ]
//           }
//         }
//         console.log(VapiAgentConfig);
//         vapiRef.current?.start('306bf699-74de-45b8-aaa5-d351458f3c17');
//         // @ts-ignore
//         // vapiRef.current?.start(VapiAgentConfig);
//         // vapiRef.current?.on('call-start', () => {
//         //   setCallStarted(true);
//         //   console.log('Call started');
//         // });
    
//         vapiRef.current?.on('call-end', () => {
//           setCallStarted(false);
//           console.log('Call ended');
//         });
    
//         vapiRef.current?.on('message', (message) => {
//           if (message.type === 'transcript') {
//             const {role , transcriptType, transcript} = message
//             console.log(`${message.role}: ${message.transcript}`);

//             if(transcriptType == 'partial'){
//               setLiveTranscript(transcript);
//               setCurrentRole(role)
//             }else if(transcriptType == 'final'){
//               // final transcript
//               setMessage((prev : any) => [...prev , {role : role, text : transcript }])
//               setLiveTranscript('')
//               setCurrentRole(null)
//             }
//           }
//         });

//         vapiRef.current?.on('speech-start', () => {
//           console.log('Assistant started speaking');
//           setCurrentRole('assistant')
//         });
//         vapiRef.current?.on('speech-end', () => {
//           console.log('Assistant stopped speaking');
//           setCurrentRole('user')
//         });
//         setLoading(false)

//       } catch (error) {
//         setLoading(true)
//         console.error('Vapi start call error:', error);
//       }
//     }

//     const endCall = async()=>{
//       setLoading(true);
//       if(!vapiRef.current)
//         return;
    
//       vapiRef.current?.stop();
//       vapiRef.current.off('call-start',() => {
//         setCallStarted(true);
//         console.log('Call started');
//       });
//       vapiRef.current.off('call-end', () => {
//         setCallStarted(false);
//         console.log('Call ended');
//       }),
//       vapiRef.current.off('message', (message) => {
//         if (message.type === 'transcript') {
//           console.log(`${message.role}: ${message.transcript}`);
//         }
//       }),

//       setCallStarted(false)
//       const res = await generateReport();
//       setLoading(false);
//     }

//     const generateReport = async()=>{
//       const result = await axios.post('/api/medical-report' , {
//         message : message,
//         sessionDetail: sessionDetail,
//         sessionId : sessionId
//       })

//       console.log(result.data);
//       return result.data
//     }

//   return (
//     <div className='p-10 border rounded-3xl bg-secondary'> 
//       <div className="flex justify-between items-center">
//         <h2 className='p1 px-2 border rounded-md flex gap-2 items-center'><Circle className={`h-4 w-4 rounded-full ${callStarted ? 'bg-green-500' : 'bg-red-500'}`}/> {callStarted ? 'Connecting...' : 'Not Connected' } </h2>
//         <h2 className='font-bold text-xl text-gray-400'>00:00</h2>
//       </div>

//       <div className="">
//         {sessionDetail &&
//         <div className="flex items-center  flex-col mt-10">
//         <Image src={sessionDetail?.selectedDoctor?.image} alt={sessionDetail?.selectedDoctor?.specialist} width={120} height={120} className='h-[100px] w-[100px] object-cover rounded-full'/>
//           <h2 className='mt-2 text-large'>{sessionDetail?.selectedDoctor?.specialist}</h2>
//           <p className='text-sm text-gray-400'> AI Medical Voice Agent</p>

//           <div className="mt-15 overflow-y-auto flex flex-col items-center px-10 md:px-28 lg:px-52 xl:px-72">
//             {
//               message?.slice(-4).map((msg , idx) =>(
//                 <div className="">
//                   <h2 className='text-gray-400 p-2' key={idx}>{msg.role} : {msg.text} </h2>
//                 </div>
//               ))
//             }
//             {liveTranscript && liveTranscript?.length>0 && <h2 className='text-lg'>{currentRole} : {liveTranscript}</h2> }
//           </div>

//           {!callStarted ? (<Button className='mt-15' onClick={StartCall} disabled={loading}>{ loading ? <Loader className='animate-spin'/> : <PhoneCall/> }Start Call </Button>)
//             : (<Button variant={'destructive'} onClick={endCall} disabled={loading}> { loading ? <Loader className='animate-spin'/> : <PhoneOff/> }End Call </Button>)}
//         </div>}
//       </div>
//     </div> 
//   )
// }

// export default MedicalVoiceAgent

'use client'
import axios from 'axios'
import { useParams, useRouter } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'
import { DoctorAgent } from '../../_components/DoctorAgentCard'
import { Circle, Loader, PhoneCall, PhoneOff } from 'lucide-react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import Vapi from '@vapi-ai/web';
import { toast } from 'sonner'

export type SessionDetail = {
  id: number,
  notes: string,
  sessionId: string,
  report: JSON,
  selectedDoctor: DoctorAgent,
  createdOn: string,
}

type messages = {
  role: string,
  text: string
}

const MedicalVoiceAgent = () => {
  const { sessionId } = useParams()
  const [sessionDetail, setSessionDetail] = useState<SessionDetail>()
  const [callStarted, setCallStarted] = useState<boolean>(false)
  const [currentRole, setCurrentRole] = useState<string | null>()
  const [liveTranscript, setLiveTranscript] = useState<string>()
  const [message, setMessage] = useState<messages[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const vapiRef = useRef<Vapi | null>(null)
  const router = useRouter()
  useEffect(() => {
    if (!vapiRef.current) {
      vapiRef.current = new Vapi(process.env.NEXT_PUBLIC_VAPI_API_KEY!)
    }
  }, [])

  useEffect(() => {
    sessionId && GetSessionDetail()
  }, [sessionId])

  const GetSessionDetail = async () => {
    const result = await axios.get('/api/session-chat?sessionId=' + sessionId)
    setSessionDetail(result.data)
  }

  const StartCall = async () => {
    try {
      setLoading(true)

      const VapiAgentConfig = {
        name: 'AI Medical Doctor Voice Agent',
        firstMessage: "Hi there! I'm your AI Medical Assistant. I'm here to help you with any health question and concerns you might have today. How are you feeling?",
        transcriber: {
          provider: 'assembly-ai',
          language: 'en'
        },
        voice: {
          provider: 'playht',
          voiceId: sessionDetail?.selectedDoctor?.voiceId
        },
        model: {
          provider: 'openai',
          model: 'gpt-4',
          messages: [
            {
              role: 'system',
              content: sessionDetail?.selectedDoctor?.agentPrompt
            }
          ]
        }
      }

      // @ts-ignore
      // vapiRef.current?.start(VapiAgentConfig); // don't delete comment that agent
            // 306bf699-74de-45b8-aaa5-d351458f3c17
        
      vapiRef.current?.start('306bf699-74de-45b8-aaa5-d351458f3c17')

      vapiRef.current?.on('call-start', () => {
        setCallStarted(true)
        setLoading(false)
        console.log('Call started')
      })

      vapiRef.current?.on('call-end', () => {
        setCallStarted(false)
        console.log('Call ended')
      })

      vapiRef.current?.on('message', (message) => {
        if (message.type === 'transcript') {
          const { role, transcriptType, transcript } = message
          console.log(`${role}: ${transcript}`)

          if (transcriptType === 'partial') {
            setLiveTranscript(transcript)
            setCurrentRole(role)
          } else if (transcriptType === 'final') {
            setMessage(prev => [...prev, { role, text: transcript }])
            setLiveTranscript('')
            setCurrentRole(null)
          }
        }
      })

      vapiRef.current?.on('speech-start', () => {
        setCurrentRole('assistant')
      })

      vapiRef.current?.on('speech-end', () => {
        setCurrentRole('user')
      })

    } catch (error) {
      setLoading(false)
      console.error('Vapi start call error:', error)
    }
  }

  const generateReport = async () => {
    const result = await axios.post('/api/medical-report', {
      message,
      sessionDetail,
      sessionId
    })
    console.log(result.data)
    return result.data
  }
  const endCall = async () => {
    setLoading(true)
    if (!vapiRef.current) return

    vapiRef.current?.stop()

    vapiRef.current.off('call-start', () => setCallStarted(true))
    vapiRef.current.off('call-end', () => setCallStarted(false))
    vapiRef.current.off('message', () => {})

    setCallStarted(false)
    const res = await generateReport()
    console.log(res);
    toast.success('Your report is generate!')
    router.replace('/dashboard')
    setLoading(false)
  }

  

  return (
    <div className='p-10 border rounded-3xl bg-secondary'>
      <div className="flex justify-between items-center">
        <h2 className='p1 px-2 border rounded-md flex gap-2 items-center'>
          <Circle className={`h-4 w-4 rounded-full ${callStarted ? 'bg-green-500' : 'bg-red-500'}`} />
          {callStarted ? 'Connecting...' : 'Not Connected'}
        </h2>
        <h2 className='font-bold text-xl text-gray-400'>00:00</h2>
      </div>

      {sessionDetail && (
        <div className="flex items-center flex-col mt-10">
          <Image
            src={sessionDetail.selectedDoctor.image}
            alt={sessionDetail.selectedDoctor.specialist}
            width={120}
            height={120}
            className='h-[100px] w-[100px] object-cover rounded-full'
          />
          <h2 className='mt-2 text-large'>{sessionDetail.selectedDoctor.specialist}</h2>
          <p className='text-sm text-gray-400'>AI Medical Voice Agent</p>

          <div className="mt-15 overflow-y-auto flex flex-col items-center px-10 md:px-28 lg:px-52 xl:px-72">
            {message?.slice(-4).map((msg, idx) => (
              <div key={idx}>
                <h2 className='text-gray-400 p-2'>{msg.role} : {msg.text}</h2>
              </div>
            ))}
            {liveTranscript && liveTranscript.length > 0 && (
              <h2 className='text-lg'>{currentRole} : {liveTranscript}</h2>
            )}
          </div>

          {!callStarted ? (
            <Button className='mt-15' onClick={StartCall} disabled={loading}>
              {loading ? <Loader className='animate-spin' /> : <PhoneCall />} Start Call
            </Button>
          ) : (
            <Button variant={'destructive'} onClick={endCall} disabled={loading}>
              {loading ? <Loader className='animate-spin' /> : <PhoneOff />} End Call
            </Button>
          )}
        </div>
      )}
    </div>
  )
}

export default MedicalVoiceAgent
