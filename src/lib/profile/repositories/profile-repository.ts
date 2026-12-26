import type { PublicProfile } from '../entities/profile';

export interface ProfileRepository {
	getPublicProfile(): PublicProfile;
}
