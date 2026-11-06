import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { addMessage } from '../apis/messages.ts'

function FormPage() {
  const [authorName, setAuthorName] = useState('')
  const [message, setMessage] = useState('')

  const mutation = useMutation({
    mutationFn: addMessage,
    onSuccess: () => {
      setAuthorName('')
      setMessage('')
    },
  })

  //invalidate query

  function handleSubmit(e: { preventDefault: () => void }) {
    e.preventDefault()
    mutation.mutate({ author_name: authorName, message })
  }

  return (
    <div className="FormPage">
      <h2>Say Tēnā koe to someone</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="your name"
          value={authorName}
          onChange={(e) => setAuthorName(e.target.value)}
        />
        <input
          placeholder="your message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? 'Sending...' : 'Submit'}Submit
        </button>
        {mutation.isError && (
          <p>Something went wrong: {mutation.error.message}</p>
        )}
      </form>
    </div>
  )
}

export default FormPage
