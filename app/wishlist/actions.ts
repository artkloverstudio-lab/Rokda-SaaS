'use server';

import Airtable from 'airtable';

// Initialize Airtable only if environment variables are present
// This prevents the build from failing if keys are missing
const base = process.env.AIRTABLE_PAT && process.env.AIRTABLE_BASE_ID 
  ? new Airtable({ apiKey: process.env.AIRTABLE_PAT }).base(process.env.AIRTABLE_BASE_ID)
  : null;

export async function submitToWishlist(formData: {
  name: string;
  email: string;
  costRange: string;
}) {
  try {
    if (!base) {
      console.warn('Airtable credentials missing. Skipping submission.');
      return { success: false, message: 'Server configuration error.' };
    }

    await base(process.env.AIRTABLE_TABLE_NAME || 'waitlist').create([
      {
        fields: {
          'Name': formData.name,
          'Email': formData.email,
          'Monthly Cost Range': formData.costRange,
        }
      }
    ]);

    return { success: true };
  } catch (error) {
    console.error('Airtable Submission Error:', error);
    return { success: false, message: 'Failed to join waitlist. Please try again.' };
  }
}
