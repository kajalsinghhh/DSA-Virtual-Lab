export interface LeaderboardEntry {
  id: string;
  name: string;
  handle: string;
  xp: number;
  solved: number;
  streak: number;
  level: number;
  avatarInitials: string;
  accent: string;
  isCurrentUser?: boolean;
}

export const SEEDED_LEADERBOARD: LeaderboardEntry[] = [
  { id: 'lb-1', name: 'Ananya Verma', handle: '@ananya_v', xp: 4850, solved: 112, streak: 28, level: 10, avatarInitials: 'AV', accent: '#8B5CF6' },
  { id: 'lb-2', name: 'Rohan Kulkarni', handle: '@rohank', xp: 4290, solved: 98, streak: 19, level: 9, avatarInitials: 'RK', accent: '#06B6D4' },
  { id: 'lb-3', name: 'Maya Lin', handle: '@mayalin_dev', xp: 3910, solved: 89, streak: 24, level: 8, avatarInitials: 'ML', accent: '#10B981' },
  { id: 'lb-4', name: 'Arjun Patel', handle: '@arjunp', xp: 3120, solved: 71, streak: 14, level: 7, avatarInitials: 'AP', accent: '#F59E0B' },
  { id: 'lb-5', name: 'Sofia Morales', handle: '@sofia_codes', xp: 2480, solved: 56, streak: 11, level: 5, avatarInitials: 'SM', accent: '#EC4899' },
  { id: 'lb-6', name: 'Liam O’Connor', handle: '@liam_dsa', xp: 1890, solved: 42, streak: 9, level: 4, avatarInitials: 'LO', accent: '#3B82F6' },
  { id: 'lb-7', name: 'Priya Nair', handle: '@priyanair', xp: 1420, solved: 31, streak: 7, level: 3, avatarInitials: 'PN', accent: '#6366F1' },
  { id: 'lb-8', name: 'Daniel Kim', handle: '@dkim', xp: 920, solved: 18, streak: 5, level: 2, avatarInitials: 'DK', accent: '#14B8A6' },
  { id: 'lb-9', name: 'Zara Khan', handle: '@zarak', xp: 560, solved: 11, streak: 4, level: 2, avatarInitials: 'ZK', accent: '#F43F5E' },
];
