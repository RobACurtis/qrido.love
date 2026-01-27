import { redirect } from 'next/navigation';

// Redirect /generate to homepage since generator is now the main page
export default function GeneratePage() {
  redirect('/');
}
