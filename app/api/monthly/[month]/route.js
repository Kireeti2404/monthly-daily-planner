import { db } from '../../../../lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
  const { month } = params;
  const docRef = doc(db, 'monthly', month);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return NextResponse.json(docSnap.data());
  } else {
    return NextResponse.json({});
  }
}

export async function POST(request, { params }) {
  const { month } = params;
  const body = await request.json();
  const docRef = doc(db, 'monthly', month);
  await setDoc(docRef, body, { merge: true });

  return NextResponse.json({ success: true });
}