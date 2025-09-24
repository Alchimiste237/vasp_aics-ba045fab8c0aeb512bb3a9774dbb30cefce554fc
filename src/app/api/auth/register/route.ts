import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/mongodb';
import { Student, Investor } from '@/models/User';

export async function POST(request: NextRequest) {
  try {
    await dbConnect();

    const { role, ...data } = await request.json();

    if (role === 'student') {
      const { studentId, schoolName, fieldOfStudy, email, password } = data;

      // Validation
      if (!studentId || !schoolName || !fieldOfStudy || !email || !password) {
        return NextResponse.json({ message: 'All fields are required' }, { status: 400 });
      }

      // Check if user already exists
      const existingStudent = await Student.findOne({ $or: [{ email }, { studentId }] });
      if (existingStudent) {
        return NextResponse.json({ message: 'Student with this email or ID already exists' }, { status: 400 });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 12);

      // Create student
      const student = new Student({
        studentId,
        schoolName,
        fieldOfStudy,
        email,
        password: hashedPassword,
      });

      await student.save();

      return NextResponse.json({ message: 'Student registered successfully' }, { status: 201 });
    } else if (role === 'investor') {
      const { name, company, email, password, phoneOrEmail } = data;

      // Validation
      if (!name || !company || !email || !password || !phoneOrEmail) {
        return NextResponse.json({ message: 'All fields are required' }, { status: 400 });
      }

      // Check if user already exists
      const existingInvestor = await Investor.findOne({ email });
      if (existingInvestor) {
        return NextResponse.json({ message: 'Investor with this email already exists' }, { status: 400 });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 12);

      // Create investor
      const investor = new Investor({
        name,
        company,
        email,
        password: hashedPassword,
        phoneOrEmail,
      });

      await investor.save();

      return NextResponse.json({ message: 'Investor registered successfully' }, { status: 201 });
    } else {
      return NextResponse.json({ message: 'Invalid role' }, { status: 400 });
    }
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
