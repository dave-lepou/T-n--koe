export interface MessageData {
  id: number
  message: string
  author_name: string
  created_at: string
}

//new interface for new messages - no need for id because of migration 'table.increments('id')' / same with time 'table.timestamp('created_at').defaultTo(knex.fn.now())'
export interface NewMessage {
  message: string
  author_name: string
}
