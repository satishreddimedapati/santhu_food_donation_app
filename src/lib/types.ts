import { z } from 'zod';

export const donationSchema = z.object({
  donorName: z.string().min(2, { message: 'Donor name must be at least 2 characters.' }),
  foodType: z.string().min(2, { message: 'Food type must be at least 2 characters.' }),
  quantity: z.coerce.number().min(1, { message: 'Quantity must be at least 1.' }),
  notes: z.string().max(500, { message: 'Notes cannot exceed 500 characters.' }).optional(),
});

export type DonationFormValues = z.infer<typeof donationSchema>;

export type Donation = {
  id: string;
  donorName: string;
  foodType: string;
  quantity: number;
  notes?: string;
  status: 'pending' | 'taken';
  createdAt: any; // Firestore Timestamp
};

export type DonationSerializable = Omit<Donation, 'createdAt'> & {
  createdAt: string; // ISO date string
};
