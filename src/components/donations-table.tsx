'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { DonationSerializable } from '@/lib/types';
import { format } from 'date-fns';
import { updateDonationStatus } from '@/app/actions';
import SubmitButton from './submit-button';
import { useToast } from '@/hooks/use-toast';

function MarkAsTakenButton({ donation }: { donation: DonationSerializable }) {
  const { toast } = useToast();
  const isTaken = donation.status === 'taken';

  const action = async (formData: FormData) => {
    try {
      await updateDonationStatus(formData);
      toast({
        title: 'Status Updated',
        description: `Donation from ${donation.donorName} marked as taken.`,
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Update Failed',
        description: 'Could not update the donation status. Please try again.',
      });
    }
  };

  return (
    <form action={action}>
      <input type="hidden" name="id" value={donation.id} />
      <SubmitButton
        size="sm"
        variant={isTaken ? 'secondary' : 'default'}
        disabled={isTaken}
        className="w-32"
      >
        {isTaken ? 'Taken' : 'Mark as Taken'}
      </SubmitButton>
    </form>
  );
}

export default function DonationsTable({ donations }: { donations: DonationSerializable[] }) {
  return (
    <div className="border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Donor Name</TableHead>
            <TableHead className="hidden sm:table-cell">Food Type</TableHead>
            <TableHead className="hidden md:table-cell">Quantity</TableHead>
            <TableHead className="hidden lg:table-cell">Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {donations.map((donation, index) => (
            <TableRow key={donation.id} className="animate-in fade-in-0" style={{ animationDelay: `${index * 50}ms` }}>
              <TableCell className="font-medium">{donation.donorName}</TableCell>
              <TableCell className="hidden sm:table-cell">{donation.foodType}</TableCell>
              <TableCell className="hidden md:table-cell">{donation.quantity}</TableCell>
              <TableCell className="hidden lg:table-cell">
                {format(new Date(donation.createdAt), 'MMM d, yyyy')}
              </TableCell>
              <TableCell>
                <Badge variant={donation.status === 'taken' ? 'secondary' : 'default'}>
                  {donation.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <MarkAsTakenButton donation={donation} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
