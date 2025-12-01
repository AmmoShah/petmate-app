'use client';

import { useState, useRef, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import Logo from '@/components/ui/Logo';
import { ProfileDropdown } from '@/components/ui/ProfileDropdown';

export default function ProfileSettingsPage() {
  const { data: session, update } = useSession();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [profileImage, setProfileImage] = useState<string | null>(session?.user?.image || null);
  const [coverPhoto, setCoverPhoto] = useState<string | null>(null);
  const [initialCoverPhoto, setInitialCoverPhoto] = useState<string | null>(null);
  const profileImageInputRef = useRef<HTMLInputElement>(null);
  const coverPhotoInputRef = useRef<HTMLInputElement>(null);

  // Fetch user data including cover photo
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch('/api/profile');
        if (response.ok) {
          const data = await response.json();
          if (data.coverPhoto) {
            setCoverPhoto(data.coverPhoto);
            setInitialCoverPhoto(data.coverPhoto);
          }
        }
      } catch (err) {
        // Silently fail - user might not have cover photo yet
      }
    };

    if (session) {
      fetchUserData();
    }
  }, [session]);

  const handleImageUpload = async (file: File, type: 'profile' | 'cover') => {
    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/profile/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to upload image');
      }

      const data = await response.json();

      if (type === 'profile') {
        setProfileImage(data.url);
      } else {
        setCoverPhoto(data.url);
      }

      return data.url;
    } catch (err) {
      setError('Failed to upload image. Please try again.');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const handleProfileImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError('Image size must be less than 5MB');
      return;
    }

    try {
      const url = await handleImageUpload(file, 'profile');
      // Update immediately for preview
    } catch (err) {
      // Error already set in handleImageUpload
    }
  };

  const handleCoverPhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setError('Image size must be less than 10MB');
      return;
    }

    try {
      const url = await handleImageUpload(file, 'cover');
      // Update immediately for preview
    } catch (err) {
      // Error already set in handleImageUpload
    }
  };

  const handleSave = async () => {
    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      const updateData: { image?: string; coverPhoto?: string } = {};

      if (profileImage && profileImage !== session?.user?.image) {
        updateData.image = profileImage;
      }

      if (coverPhoto) {
        updateData.coverPhoto = coverPhoto;
      }

      if (Object.keys(updateData).length === 0) {
        setError('No changes to save');
        setIsLoading(false);
        return;
      }

      const response = await fetch('/api/profile/update', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updateData),
      });

      if (!response.ok) {
        throw new Error('Failed to update profile');
      }

      // Update session
      await update();
      setSuccess('Profile updated successfully!');
      
      // Update initial cover photo to current value
      if (coverPhoto) {
        setInitialCoverPhoto(coverPhoto);
      }
    } catch (err) {
      setError('Failed to update profile. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!session) {
    router.push('/login');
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
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Profile Settings</CardTitle>
            <CardDescription>
              Update your profile picture and cover photo
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Cover Photo */}
            <div>
              <label className="block text-sm font-medium text-text-700 mb-2">
                Cover Photo
              </label>
              <div className="relative w-full h-48 rounded-xl overflow-hidden bg-neutral-100 border-2 border-dashed border-neutral-300">
                {(coverPhoto || initialCoverPhoto) ? (
                  <img
                    src={coverPhoto || initialCoverPhoto || ''}
                    alt="Cover photo"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center">
                      <svg
                        className="mx-auto h-12 w-12 text-neutral-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      <p className="mt-2 text-sm text-neutral-600">No cover photo</p>
                    </div>
                  </div>
                )}
                <input
                  ref={coverPhotoInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleCoverPhotoChange}
                  className="hidden"
                />
                <button
                  onClick={() => coverPhotoInputRef.current?.click()}
                  className="absolute bottom-4 right-4 bg-white px-4 py-2 rounded-lg shadow-md hover:bg-neutral-50 transition-colors text-sm font-medium text-text-700"
                >
                  {(coverPhoto || initialCoverPhoto) ? 'Change' : 'Upload'}
                </button>
              </div>
            </div>

            {/* Profile Picture */}
            <div>
              <label className="block text-sm font-medium text-text-700 mb-2">
                Profile Picture
              </label>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Profile"
                      className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-full bg-primary-500 flex items-center justify-center text-white font-semibold text-2xl border-4 border-white shadow-md">
                      {(session.user.name || session.user.email || 'U')
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                        .toUpperCase()
                        .slice(0, 2)}
                    </div>
                  )}
                </div>
                <div>
                  <input
                    ref={profileImageInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleProfileImageChange}
                    className="hidden"
                  />
                  <Button
                    variant="outline"
                    onClick={() => profileImageInputRef.current?.click()}
                    disabled={isLoading}
                  >
                    {profileImage ? 'Change Picture' : 'Upload Picture'}
                  </Button>
                  <p className="text-xs text-text-600 mt-1">
                    JPG, PNG or GIF. Max size 5MB
                  </p>
                </div>
              </div>
            </div>

            {/* Messages */}
            {error && (
              <div className="p-4 bg-accent-50 border border-accent-200 rounded-xl text-sm text-accent-700">
                {error}
              </div>
            )}

            {success && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-xl text-sm text-green-700">
                {success}
              </div>
            )}

            {/* Save Button */}
            <div className="flex justify-end">
              <Button
                onClick={handleSave}
                loading={isLoading}
                disabled={isLoading || (profileImage === session?.user?.image && coverPhoto === initialCoverPhoto)}
              >
                Save Changes
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

