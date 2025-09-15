'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { collection, addDoc, serverTimestamp, doc, updateDoc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { donationSchema } from '@/lib/types';
import { auth } from '@/lib/firebase';

export async function addDonation(formData: FormData) {
  const values = {
    donorName: formData.get('donorName'),
    foodType: formData.get('foodType'),
    quantity: formData.get('quantity'),
    notes: formData.get('notes'),
  };

  const validatedFields = donationSchema.safeParse(values);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  // Ensure user is authenticated
  if (!auth.currentUser) {
    throw new Error('You must be logged in to donate.');
  }

  try {
    await addDoc(collection(db, 'donations'), {
      ...validatedFields.data,
      status: 'pending',
      createdAt: serverTimestamp(),
      userId: auth.currentUser.uid,
    });
  } catch (error) {
    console.error('Error adding donation:', error);
    throw new Error('Failed to add donation to the database.');
  }

  revalidatePath('/donations');
  redirect('/donations');
}


export async function updateDonationStatus(formData: FormData) {
  const id = formData.get('id') as string;

  if (!id) {
    throw new Error('Donation ID is missing.');
  }
  
  if (!auth.currentUser) {
    throw new Error('You must be logged in to update a donation.');
  }

  try {
    const donationRef = doc(db, 'donations', id);
    await updateDoc(donationRef, {
      status: 'taken',
    });
  } catch (error) {
    console.error('Error updating donation status:', error);
    throw new Error('Failed to update donation status.');
  }

  revalidatePath('/donations');
}
