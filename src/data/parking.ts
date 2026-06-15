export const PARKING_ROWS = ['A', 'B', 'C', 'D'] as const;
export const PARKING_COLS = [1, 2, 3, 4, 5, 6] as const;

export type ParkingSpotId = `${(typeof PARKING_ROWS)[number]}${number}`;

export const OCCUPIED_SPOTS: ParkingSpotId[] = [
  'A2',
  'A4',
  'B1',
  'B4',
  'B6',
  'C2',
  'C5',
  'D1',
  'D3',
  'D6',
];

export const PARKING_DURATIONS = ['1h', '2h', '4h', 'All Day'] as const;

export type ParkingDuration = (typeof PARKING_DURATIONS)[number];

export const DEFAULT_SELECTED_SPOT: ParkingSpotId = 'B3';

export function formatSpotLabel(spot: ParkingSpotId): string {
  return `Spot ${spot[0]}${spot.slice(1)} selected`;
}
