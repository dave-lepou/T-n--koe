import { Router } from 'express'

import * as db from '../db/messages.ts'

const router = Router()

router.get('/', async (req, res) => {
  try {
    const messages = await db.getMessages()
    res.json({ messages })
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Something went wrong' })
  }
})

router.post('/', async (req, res) => {
  const { message, author_name } = req.body

  if (
    typeof message !== 'string' ||
    message.length === 0 ||
    typeof author_name !== 'string' ||
    author_name.length === 0
  ) {
    return res.status(400).json({ message: 'Message and author are required' })
  }

  try {
    await db.createMessage(message, author_name)
    res.status(201).json({ message: 'Message created' })
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Something went wrong' })
  }
})

export default router
