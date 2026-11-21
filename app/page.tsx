import { getResearchSession } from '@/lib/auth/session';
import { getAdminUser } from '@/lib/auth/admin';
import { LandingContainer } from '@/components/auth/LandingContainer';

export default async function LandingPage() {
  const [researchSession, adminAuth] = await Promise.all([
    getResearchSession(),
    getAdminUser(),
  ]);

  return (
    <LandingContainer
      researchSession={researchSession}
      adminUser={
        adminAuth
          ? {
              id: adminAuth.user.id,
              email: adminAuth.user.email ?? null,
              displayName: adminAuth.profile.displayName,
            }
          : null
      }
    />
  );
}
