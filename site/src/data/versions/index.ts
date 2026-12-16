import type { ModelVersion } from '../types';
import { tao05 } from './tao-0.5';
import { tao10 } from './tao-1.0';

export const latestVersionId = 'tao-0.5';

export const versions: ModelVersion[] = [tao05, tao10];

export const latestVersion =
  versions.find((version) => version.id === latestVersionId) ?? tao05;

export const publishedVersions = versions.filter(
  (version) => version.status !== 'planned',
);

export function getVersion(id: string) {
  return versions.find((version) => version.id === id);
}
