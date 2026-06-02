import bcrypt from 'bcryptjs';
import User from '../models/User.js';

export async function ensureAdminUser() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.warn('Admin credentials are not configured. Login will be unavailable until ADMIN_EMAIL and ADMIN_PASSWORD are set.');
    return;
  }

  const normalizedEmail = email.toLowerCase();
  const existingUser = await User.findOne({ email: normalizedEmail });

  if (existingUser) {
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  await User.create({
    name: 'Vraj Patel Admin',
    email: normalizedEmail,
    password: hashedPassword,
    role: 'admin'
  });

  console.log(`Seeded admin user ${normalizedEmail}`);
}