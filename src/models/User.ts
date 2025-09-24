import mongoose, { Document, Schema } from 'mongoose';

export interface IStudent extends Document {
  studentId: string;
  schoolName: string;
  fieldOfStudy: string;
  email: string;
  password: string;
  role: 'student';
  createdAt: Date;
}

export interface IInvestor extends Document {
  name: string;
  company: string;
  email: string;
  password: string;
  phoneOrEmail: string;
  role: 'investor';
  createdAt: Date;
}

export interface IAdmin extends Document {
  username: string;
  email: string;
  password: string;
  role: 'admin';
  createdAt: Date;
}

const StudentSchema: Schema = new Schema({
  studentId: { type: String, required: true, unique: true },
  schoolName: { type: String, required: true },
  fieldOfStudy: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'student' },
  createdAt: { type: Date, default: Date.now },
});

const InvestorSchema: Schema = new Schema({
  name: { type: String, required: true },
  company: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phoneOrEmail: { type: String, required: true },
  role: { type: String, default: 'investor' },
  createdAt: { type: Date, default: Date.now },
});

const AdminSchema: Schema = new Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'admin' },
  createdAt: { type: Date, default: Date.now },
});

export const Student = mongoose.models.Student || mongoose.model<IStudent>('Student', StudentSchema);
export const Investor = mongoose.models.Investor || mongoose.model<IInvestor>('Investor', InvestorSchema);
export const Admin = mongoose.models.Admin || mongoose.model<IAdmin>('Admin', AdminSchema);
