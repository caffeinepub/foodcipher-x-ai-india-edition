import { useState, useEffect } from 'react';
import { useActor } from './useActor';
import { useInternetIdentity } from './useInternetIdentity';

interface HealthProfile {
  age: number;
  weight: number;
}

export function useHealthProfile() {
  const { actor } = useActor();
  const { identity } = useInternetIdentity();
  const [profile, setProfile] = useState<HealthProfile | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      if (!actor || !identity) return;
      
      try {
        const principal = identity.getPrincipal();
        const data = await actor.getUserHealthProfile(principal);
        setProfile({
          age: Number(data.age),
          weight: Number(data.weight),
        });
      } catch (error) {
        // Profile doesn't exist yet
        console.log('No profile found');
      }
    };

    loadProfile();
  }, [actor, identity]);

  const saveProfile = async (age: number, weight: number) => {
    if (!actor) return;
    
    setIsLoading(true);
    try {
      await actor.saveUserHealthProfile(BigInt(age), BigInt(weight));
      setProfile({ age, weight });
    } catch (error) {
      console.error('Failed to save profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return { profile, saveProfile, isLoading };
}
