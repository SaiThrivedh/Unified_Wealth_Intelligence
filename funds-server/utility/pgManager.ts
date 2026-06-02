import {Client} from "pg";
import dotenv from 'dotenv'

dotenv.config();

const client = new Client({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 5432,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl: {
    rejectUnauthorized: false
  }
});


client.connect()
    .then(() => console.log('Connected to PostgreSQL database'))    
    .catch((err) => console.error('Error connecting to PostgreSQL database:', err));

export default client;
