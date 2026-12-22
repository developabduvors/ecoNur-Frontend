'use server';

import { revalidatePath } from 'next/cache';

// Rebuilds the cached page so a new review shows up without the 5 minute wait
export async function refreshReviews(): Promise<void> {
  revalidatePath('/baholar');
}
