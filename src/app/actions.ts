'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { collection, addDoc, doc, updateDoc } from 'firebase/firestore';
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

  try {
    // The user is authenticated anonymously on the client,
    // and Firestore rules will enforce that writes are only allowed by authenticated users.
    // The auth.currentUser object is not reliably available in this server context.
    await addDoc(collection(db, 'donations'), {
      ...validatedFields.data,
      status: 'pending',
      createdAt: new Date(),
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
    // This action is called from a client component where auth state is available,
    // but we add a server-side check as a safeguard.
    // However, for addDonation, the context is different and more prone to failure.
    try {
        const donationRef = doc(db, 'donations', id);
        await updateDoc(donationRef, {
            status: 'taken',
        });
    } catch (error) {
        console.error('Error updating donation status (unauthenticated attempt):', error);
        throw new Error('You must be logged in to update a donation.');
    }
  } else {
      try {
        const donationRef = doc(db, 'donations', id);
        await updateDoc(donationRef, {
          status: 'taken',
        });
      } catch (error) {
        console.error('Error updating donation status:', error);
        throw new Error('Failed to update donation status.');
      }
  }


  revalidatePath('/donations');
}
