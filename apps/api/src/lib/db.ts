import { Sequelize } from 'sequelize'
import { DATABASE_URL } from '#lib/config.ts'

const sequelize = new Sequelize(DATABASE_URL, { logging: false })

const connectToDatabase = async () => {
  try {
    await sequelize.authenticate()
    console.log('connected to the database')
  } catch (err) {
    console.error('failed to connect to the database', err)
  }
}

const closeDatabase = () => sequelize.close()

export { sequelize, connectToDatabase, closeDatabase }
