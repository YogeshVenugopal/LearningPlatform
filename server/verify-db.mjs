import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { User } from './src/models/user.model.js';

const t0 = Date.now();
await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 15000 });
console.log(`Connected to Atlas in ${Date.now() - t0}ms`);

const users = await User.find().select('+passwordHash').lean();
console.log(`Total users in DB: ${users.length}`);
for (const user of users) {
  console.log(JSON.stringify({ email: user.email, role: user.role, hashPrefix: (user.passwordHash || '').slice(0, 7), createdAt: user.createdAt }));
}

const envEmail = String(process.env.SEED_ADMIN_EMAIL || '').toLowerCase();
const envPass = process.env.SEED_ADMIN_PASSWORD;
const admin = users.find((user) => user.email === envEmail);
if (admin) {
  console.log(`Admin ${envEmail}: bcrypt.compare(env password, stored hash) →`, await bcrypt.compare(envPass || '', admin.passwordHash));
} else {
  console.log(`Admin ${envEmail} NOT found in DB — seed needs to be re-run.`);
}

await mongoose.disconnect();
