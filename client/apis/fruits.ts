import request from 'superagent'

const rootURL = new URL(`/api/v1`, document.baseURI)

// export async function getFruits() {
//   const response = await request.get(`${rootURL}/fruits`)
//   return response.body.fruits as string[]
// }

export async function getMessages() {
  const response = await request.get(`${rootURL}/messages`)
  return response.body.messages as string[]
}
