'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import Logo from '@/components/ui/Logo';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

// Icons
const EmailIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
  </svg>
);

export default function VerifyEmailPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [email, setEmail] = useState('');
  const searchParams = useSearchParams();
  const errorParam = searchParams.get('error');
  const emailParam = searchParams.get('email');

  useEffect(() => {
    if (errorParam) {
      setError(errorParam);
    }
    if (emailParam) {
      setEmail(emailParam);
    }
  }, [errorParam, emailParam]);

  const handleResend = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    if (!email) {
      setError('Please enter your email address');
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/auth/resend-verification', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to resend verification email');
        return;
      }

      setSuccess('Verification email sent! Please check your inbox.');
    } catch (error) {
      setError('An error occurred. Please try again.');
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-secondary-50 to-accent-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Logo size="lg" className="mx-auto" />
        </div>

        {/* Verify Email Card */}
        <Card className="shadow-gentle">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl text-text-900">
              Verify Your Email
            </CardTitle>
            <CardDescription className="text-text-600">
              {error 
                ? 'There was an issue verifying your email'
                : 'Please verify your email address to continue'}
            </CardDescription>
          </CardHeader>

          <CardContent>
            {error && !email && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                <p className="text-sm text-red-800 text-center">{error}</p>
              </div>
            )}

            {success && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                <p className="text-sm text-green-800 text-center">{success}</p>
              </div>
            )}

            <form onSubmit={handleResend} className="space-y-6">
              <Input
                label="Email address"
                type="email"
                name="email"
                placeholder="Enter your email"
                icon={<EmailIcon />}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              {error && email && <p className="text-sm text-red-500 text-center">{error}</p>}

              <Button
                type="submit"
                className="w-full"
                loading={isLoading}
                variant="outline"
                size="lg"
              >
                {isLoading ? 'Sending...' : 'Resend Verification Email'}
              </Button>
            </form>

            <div className="mt-6 text-center space-y-2">
              <p className="text-sm text-text-600">
                Already verified?{' '}
                <Link
                  href="/login"
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

