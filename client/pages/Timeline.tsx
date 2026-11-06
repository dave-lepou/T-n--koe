import { useQuery } from '@tanstack/react-query'
import { getMessages } from '../apis/messages.ts'
import Message from '../components/Message.tsx'

// Timeline page (sits inside of the homepage)
// The timeline will show all the current messages
// create an apiClient function that calls the get request for all messages
// In this file, useQuery to cache and store that

// --------- getMessages DATA ---------
//.  [{"id":1,"message":"Thank you!","author_name":"Aroha","created_at":"2026-11-05 21:02:44"},
//    {"id":2,"message":"Thanks for your help.","author_name":"Mere","created_at":"2026-11-05 21:02:44"},
//    {"id":3,"message":"I appreciate it!","author_name":"Tane","created_at":"2026-11-05 21:02:44"}]

function Timeline() {
  const {
    data: messages = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['timeline_messages'],
    queryFn: getMessages,
  })

  if (isLoading) return <p>Loading messages...</p>
  if (isError) return <p>Could not load messages{error.message}</p>
  if (messages.length === 0)
    return <p>No thank-you messages yet. Be the first to share one.</p>
  return (
    <>
      <div className="timeline">
        <h1>Timeline</h1>
      </div>
      <ul>
        {messages.map((m) => (
          <li key={m.id}>
            <Message message={m} />
          </li>
        ))}
      </ul>
    </>
  )
}

export default Timeline
