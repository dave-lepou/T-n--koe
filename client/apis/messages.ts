import request from 'superagent'
import { MessageData, NewMessage } from '../../models/message'

const rootURL = new URL(`/api/v1`, document.baseURI)

// export async function getFruits() {
//   const response = await request.get(`${rootURL}/fruits`)
//   return response.body.fruits as string[]
// }

export async function getMessages(): Promise<MessageData[]> {
  const response = await request.get(`${rootURL}/messages`)
  return response.body.messages as MessageData[]
}

//POST
export async function addMessage(newMessage: NewMessage) {
  const res = await request.post(`${rootURL}/messages`).send(newMessage)
  return res.body as MessageData
}
