import { validateProfile, type PublicProfile } from '../entities/profile';
import type { ProfileRepository } from '../repositories/profile-repository';

export function getProfile(repo: ProfileRepository): PublicProfile {
	return repo.getPublicProfile();
}

export { validateProfile };
