import connection from './connection.ts'

export async function getMessages(db = connection) {
  return db('messages').select().orderBy('created_at', 'desc')
}

export async function createMessage(
  message: string,
  authorName: string,
  db = connection,
) {
  return db('messages').insert({
    message,
    author_name: authorName,
  })
}
