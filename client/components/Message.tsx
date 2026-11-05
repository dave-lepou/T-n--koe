// This is component for a singular message
import type { MessageData } from '../../models/message'

function Message({ message }: { message: MessageData }) {
  return (
    <article className="message">
      <p>{message.message}</p>
      <p>{message.author_name}</p>
      <time>{message.created_at}</time>
    </article>
  )
}

export default Message
