import request from 'superagent'
import { MessageData } from '../../models/message'

const rootURL = new URL(`/api/v1`, document.baseURI)

// export async function getFruits() {
//   const response = await request.get(`${rootURL}/fruits`)
//   return response.body.fruits as string[]
// }

export async function getMessages(): Promise<MessageData[]> {
  const response = await request.get(`${rootURL}/messages`)
  return response.body.messages as MessageData[]
}
