'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import Logo from '@/components/ui/Logo';
import { ProfileDropdown } from '@/components/ui/ProfileDropdown';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';

export default function Home() {
  const router = useRouter();
  const { data: session, status } = useSession();
  
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);
  
  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 via-secondary-50 to-accent-50 flex items-center justify-center">
        <div className="text-center">
          <Logo size="lg" className="mx-auto mb-4" />
          <p className="text-text-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-secondary-50 to-accent-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-comfort-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Logo size="md" />
            <ProfileDropdown />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-900">
            Welcome back, {session.user?.name || session.user?.email}!
          </h1>
          <p className="text-text-600 mt-2">
            Manage your pets and connect with the PetMate community
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>My Pets</CardTitle>
              <CardDescription>Manage your furry friends</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-text-600">No pets added yet. Add your first pet to get started!</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Appointments</CardTitle>
              <CardDescription>Schedule vet visits and grooming</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-text-600">No upcoming appointments. Schedule your first visit!</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Health Records</CardTitle>
              <CardDescription>Track vaccinations and medical history</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-text-600">Keep your pet&apos;s health information organized here.</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
