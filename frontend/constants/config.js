// constants/config.js

export const BASE_URL = 'http://192.168.1.100:3000';

export const MOCK_SESSIONS = [
  { id: '20250223_093000', name: 'Match Day 1 (23/02/2025)' },
  { id: '20250224_110000', name: 'Match Day 2 (24/02/2025)' },
  { id: '20250225_190000', name: 'Match Day 3 (25/02/2025)' },
  { id: '20250226_080000', name: 'Match Day 4 (26/02/2025)' },
];

export const MOCK_PLAYERS = [
  { id: 1, name: 'Pod 01 - John D.', position: 'Forward', avatar: 'https://placehold.co/40x40/50bda1/ffffff?text=P1' },
  { id: 2, name: 'Pod 02 - Jane S.', position: 'Midfielder', avatar: 'https://placehold.co/40x40/f4b000/ffffff?text=P2' },
  { id: 3, name: 'Pod 03 - Tom H.', position: 'Defender', avatar: 'https://placehold.co/40x40/e65c55/ffffff?text=P3' },
  { id: 4, name: 'Pod 04 - Alex F.', position: 'Goalkeeper', avatar: 'https://placehold.co/40x40/737373/ffffff?text=P4' },
  { id: 5, name: 'Pod 05 - Chris B.', position: 'Forward', avatar: 'https://placehold.co/40x40/581c87/ffffff?text=P5' },
];

export const METRICS_OPTIONS = [
  { label: 'Total Distance (m)', value: 'total_distance' },
  { label: 'High-Speed Running (HSR) (m)', value: 'hsr_distance' },
  { label: 'Sprint Distance (m)', value: 'sprint_distance' },
  { label: 'Top Speed (km/h)', value: 'top_speed' },
  { label: 'Count of Sprints', value: 'sprint_count' },
  { label: 'Player Load (3D) (AU)', value: 'player_load_3d' },
  { label: 'HR Max (bpm)', value: 'hr_max' },
];

export const COMPARISON_MODES = [
  { label: 'Team Average (Players vs 1 Match)', value: 'team', icon: 'users' },
  { label: 'Individual Comparison (1 Player vs Matches)', value: 'individual', icon: 'calendar' },
];

export const NAV_ITEMS = [
  { label: 'BLE/Upload Connection', page: 'Home' },
  { label: 'Player/Pod Profiles', page: 'Profiles' },
  { label: 'Compare Analytics', page: 'Compare' },
];