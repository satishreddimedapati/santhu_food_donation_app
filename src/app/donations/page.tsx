import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Donation, DonationSerializable } from '@/lib/types';
import DonationsTable from '@/components/donations-table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { HandHeart } from 'lucide-react';

async function getDonations() {
  try {
    const donationsRef = collection(db, 'donations');
    // The orderBy clause requires a composite index in Firestore.
    // Removing it to prevent errors in environments where the index is not automatically created.
    // const q = query(donationsRef, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(donationsRef);
    const donations = querySnapshot.docs.map((doc) => {
      const data = doc.data() as Omit<Donation, 'id'>;
      // Handle cases where createdAt might not exist yet for a new document
      const createdAt = data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : new Date(data.createdAt).toISOString();
      return {
        ...data,
        id: doc.id,
        createdAt: createdAt,
      } as DonationSerializable;
    });
     // Sort donations on the client-side
    donations.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return donations;
  } catch (error: any) {
    if (error.code === 'failed-precondition' && error.message.includes('requires an index')) {
      console.error(
        'Firestore index required. Please create a composite index for the `donations` collection on `createdAt` descending.'
      );
      // Return empty array and let the UI handle it gracefully
      return [];
    }
    console.error('Error fetching donations:', error);
    // In a real app, you might want to throw the error to be caught by an error boundary
    return [];
  }
}

export default async function DonationsPage() {
  const donations = await getDonations();

  return (
    <div className="container py-8">
      <Card className="animate-in fade-in-0 duration-500">
        <CardHeader>
          <CardTitle>Available Donations</CardTitle>
          <CardDescription>
            Browse the list of available food donations. Mark items as 'taken' once they have been collected.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {donations.length > 0 ? (
            <DonationsTable donations={donations} />
          ) : (
            <div className="text-center py-16 border-2 border-dashed rounded-lg">
              <HandHeart className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold">No Donations Yet</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Be the first to contribute! Donations will appear here.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
