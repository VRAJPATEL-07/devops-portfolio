import dotenv from 'dotenv';
import app from './src/app.js';
import connectDatabase from './src/config/db.js';
import { ensureAdminUser } from './src/utils/seedAdmin.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

async function startServer() {
  await connectDatabase();
  await ensureAdminUser();

  app.listen(PORT, () => {
    console.log(`Backend listening on port ${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});