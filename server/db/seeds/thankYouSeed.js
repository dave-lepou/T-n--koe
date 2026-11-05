export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('messages').del()

  // Inserts seed entries
  await knex('messages').insert([
    { author_name: 'Aroha', message: 'Thank you!' },
    { author_name: 'Mere', message: 'Thanks for your help.' },
    { author_name: 'Tane', message: 'I appreciate it!' },
  ])
}
