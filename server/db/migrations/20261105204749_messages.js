/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  return knex.schema.createTable('messages', (table) => {
    table.increments('id')
    table.string('message')
    table.string('author_name')
    table.timestamp('created_at').defaultTo(knex.fn.now())
  })
}
/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  return knex.schema.dropTable('messages')
}
