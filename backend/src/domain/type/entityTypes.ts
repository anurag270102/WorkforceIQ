export const roleScopes = ['organization', 'platform'] as const;
export type RoleScope = (typeof roleScopes)[number];

export const skillLevels = [
  'beginner',
  'intermediate',
  'advanced',
  'expert',
] as const;
export type SkillLevel = (typeof skillLevels)[number];

export const projectStatuses = ['planned', 'active', 'completed'] as const;
export type ProjectStatus = (typeof projectStatuses)[number];
export const defaultProjectStatus = projectStatuses[0];
