'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { donationSchema, type DonationFormValues } from '@/lib/types';
import { addDonation } from '@/app/actions';

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import SubmitButton from './submit-button';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export default function DonationForm() {
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<DonationFormValues>({
    resolver: zodResolver(donationSchema),
    defaultValues: {
      donorName: '',
      foodType: '',
      quantity: 1,
      notes: '',
    },
  });

  const onSubmit = async (values: DonationFormValues) => {
    const formData = new FormData();
    Object.entries(values).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, String(value));
      }
    });

    try {
      await addDonation(formData);
      // On success, the server action will redirect. 
      // We can show a success toast here, but the user will be navigated away immediately.
      // If the action throws an error, it will be caught below.
    } catch (error) {
       // A redirect from a server action can sometimes be caught as an error on the client.
      // We will only show the error toast if it's not a navigation-related interruption.
      if (error && typeof error === 'object' && 'digest' in error) {
        const digest = (error as { digest: string }).digest;
        // This is a common digest for navigation interruptions.
        // We can add more specific checks if needed.
        if (digest.includes('NEXT_REDIRECT')) {
           // This is an expected redirect, not a true error. Do nothing.
           return;
        }
      }
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to submit your donation. Please try again.',
      });
    }
  };

  return (
    <Card>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle>Donation Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="donorName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Jane Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="foodType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Type of Food</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Canned Goods, Fresh Produce" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="quantity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Quantity</FormLabel>
                  <FormControl>
                    <Input type="number" min="1" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Additional Notes (Optional)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Expiration dates, special instructions" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <SubmitButton className="w-full">Submit Donation</SubmitButton>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
