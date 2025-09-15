# **App Name**: FoodConnect

## Core Features:

- Anonymous Authentication: Allow users to access the app using Firebase Anonymous Authentication, streamlining the donation process.
- Food Donation Submission: Enable donors to submit food donation details (name, type, quantity, notes) via a form, which is then saved to Firestore with a 'pending' status.
- Donation Listing: Display donations in a sortable, filterable table with columns for donor name, food type, quantity, notes, and status, providing a clear overview for NGOs/volunteers.
- Status Update: Implement a 'Mark as Taken' button for each donation, allowing NGOs/volunteers to update the donation status in Firestore, indicating when a donation has been claimed.

## Style Guidelines:

- Primary color: A warm, inviting orange (#FF7043) to evoke feelings of generosity and community.
- Background color: A light, desaturated orange (#FFF3E0) to provide a comforting and clean backdrop.
- Accent color: A complementary blue (#64B5F6) to highlight key interactive elements like buttons and status indicators.
- Font pairing: Use 'PT Sans' (sans-serif) for both headlines and body text for readability and a modern feel.
- Employ a clean, card-based layout with sufficient whitespace to avoid clutter. Angular Material components will provide consistency.
- Utilize simple, easily recognizable icons from Angular Material icons to represent different food types and donation statuses.
- Use subtle animations for status changes (e.g., color change with a smooth transition) and form submission confirmations to provide visual feedback.