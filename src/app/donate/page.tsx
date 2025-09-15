import DonationForm from '@/components/donation-form';

export default function DonatePage() {
  return (
    <div className="container py-8">
      <div className="max-w-2xl mx-auto animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
        <div className="text-center mb-8">
          <h1 className="font-headline text-3xl md:text-4xl font-bold">Donate Food</h1>
          <p className="mt-2 text-muted-foreground">
            Fill out the form below to add your donation to the list.
          </p>
        </div>
        <DonationForm />
      </div>
    </div>
  );
}
