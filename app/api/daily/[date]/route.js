// app/api/daily/[date]/route.js
import { db } from '../../../../lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
  const { date } = params;
  const docRef = doc(db, 'daily', date);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return NextResponse.json(docSnap.data());
  } else {
    return NextResponse.json({});
  }
}

export async function POST(request, { params }) {
  const { date } = params;
  const body = await request.json();
  const docRef = doc(db, 'daily', date);
  await setDoc(docRef, body, { merge: true });

  return NextResponse.json({ success: true });
}