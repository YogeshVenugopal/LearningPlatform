import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

const refreshSessionSchema = new mongoose.Schema({
  tokenHash: { type: String, required: true },
  expiresAt: { type: Date, required: true },
}, { _id: false });

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  passwordHash: { type: String, required: true, select: false },
  role: { type: String, enum: ['STUDENT', 'ADMIN'], default: 'STUDENT' },
  refreshSessions: { type: [refreshSessionSchema], default: [], select: false },
}, { timestamps: true });

userSchema.methods.comparePassword = function comparePassword(password) {
  return bcrypt.compare(password, this.passwordHash);
};

userSchema.statics.hashPassword = (password) => bcrypt.hash(password, 12);

userSchema.set('toJSON', {
  transform: (_, result) => {
    delete result.passwordHash;
    delete result.refreshSessions;
    delete result.__v;
    return result;
  },
});

export const User = mongoose.model('User', userSchema);
