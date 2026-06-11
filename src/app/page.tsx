import { redirect } from 'next/navigation';

export default function Home() {
  // Simple redirect to dashboard for the prototype
  redirect('/dashboard');
}