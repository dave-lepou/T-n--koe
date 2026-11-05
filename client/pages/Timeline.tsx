import { useQuery } from '@tanstack/react-query'

// Timeline page (sits inside of the homepage)
// The timeline will show all the current messages

// create an apiClient function that calls the get request for all messages
// In this file, useQuery to cache and store that 

// api client function
import {getMessages} from '../apis/messages.ts'
import Message from '../components/Message.tsx'
import MessageData from '../../models/message.ts'

//.            [{"id":1,"message":"Thank you!","author_name":"Aroha","created_at":"2026-11-05 21:02:44"},
//              {"id":2,"message":"Thanks for your help.","author_name":"Mere","created_at":"2026-11-05 21:02:44"},
//              {"id":3,"message":"I appreciate it!","author_name":"Tane","created_at":"2026-11-05 21:02:44"}]

function Timeline() {
  const {data: MessageData, isLoading, isError, error} = useQuery({
    queryKey: ['timeline_messages'],
    queryFn: getMessages
  })

  if (isLoading) return <p>Loading messages...</p>
  if (isError) return <p>Could not load messages{error.message}</p> 
  return (
    <>
      <div className="timeline">
        <h1>Timeline</h1>
      </div>
      
      {/* Loop over database, map out message components */}
      <ul>
        {data.map((message) => <li key=message.id></Message></li>)}
      </ul>
    </>
  )
}

export default Timeline
