import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function POST(request) {
  const { fullname, email, mobile } = await request.json();
  try {
    await pool.query(
    'INSERT INTO enqueries (student_name, email, mobile) VALUES (?, ?, ?)',
    [fullname, email, mobile]
  );
  return NextResponse.json({ message: 'Success.' }, { status: 200 });
  }catch (error) {
    console.error('Error inserting data into the database:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
  
  
}
