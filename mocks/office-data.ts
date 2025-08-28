export interface Seat {
  id: string;
  name: string;
  x: number;
  y: number;
  isAvailable: boolean;
  amenities: string[];
}

export interface MeetingRoom {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  capacity: number;
}

export interface Amenity {
  id: string;
  type: 'kitchen' | 'bathroom' | 'printer';
  x: number;
  y: number;
}

export interface Floor {
  id: string;
  name: string;
  width: number;
  height: number;
  seats: Seat[];
  meetingRooms: MeetingRoom[];
  amenities: Amenity[];
}

export const floors: Floor[] = [
  {
    id: '1',
    name: '2nd Floor',
    width: 350,
    height: 400,
    seats: [
      // Row A
      { id: 'A1', name: 'A1', x: 50, y: 50, isAvailable: true, amenities: ['monitor'] },
      { id: 'A2', name: 'A2', x: 100, y: 50, isAvailable: true, amenities: ['monitor'] },
      { id: 'A3', name: 'A3', x: 150, y: 50, isAvailable: true, amenities: ['monitor', 'standing'] },
      { id: 'A4', name: 'A4', x: 200, y: 50, isAvailable: false, amenities: [] },
      
      // Row B
      { id: 'B1', name: 'B1', x: 50, y: 120, isAvailable: true, amenities: ['monitor'] },
      { id: 'B2', name: 'B2', x: 100, y: 120, isAvailable: true, amenities: ['monitor'] },
      { id: 'B3', name: 'B3', x: 150, y: 120, isAvailable: true, amenities: ['monitor'] },
      { id: 'B4', name: 'B4', x: 200, y: 120, isAvailable: true, amenities: ['monitor', 'standing'] },
      
      // Row C
      { id: 'C1', name: 'C1', x: 50, y: 190, isAvailable: true, amenities: ['monitor'] },
      { id: 'C2', name: 'C2', x: 100, y: 190, isAvailable: true, amenities: ['monitor'] },
      { id: 'C3', name: 'C3', x: 150, y: 190, isAvailable: true, amenities: ['monitor'] },
      { id: 'C4', name: 'C4', x: 200, y: 190, isAvailable: true, amenities: ['monitor'] },
      
      // Row D
      { id: 'D1', name: 'D1', x: 50, y: 260, isAvailable: true, amenities: ['monitor', 'standing'] },
      { id: 'D2', name: 'D2', x: 100, y: 260, isAvailable: true, amenities: ['monitor'] },
      { id: 'D3', name: 'D3', x: 150, y: 260, isAvailable: true, amenities: ['monitor'] },
      { id: 'D4', name: 'D4', x: 200, y: 260, isAvailable: true, amenities: ['monitor'] },
    ],
    meetingRooms: [
      {
        id: 'mr1',
        name: 'Conference A',
        x: 270,
        y: 50,
        width: 60,
        height: 80,
        capacity: 8,
      },
      {
        id: 'mr2',
        name: 'Meeting B',
        x: 270,
        y: 150,
        width: 60,
        height: 60,
        capacity: 4,
      },
    ],
    amenities: [
      { id: 'kitchen1', type: 'kitchen', x: 280, y: 320 },
      { id: 'bathroom1', type: 'bathroom', x: 50, y: 320 },
      { id: 'printer1', type: 'printer', x: 150, y: 320 },
    ],
  },
  {
    id: '2',
    name: '3rd Floor',
    width: 350,
    height: 400,
    seats: [
      // Row E
      { id: 'E1', name: 'E1', x: 50, y: 50, isAvailable: true, amenities: ['monitor', 'standing'] },
      { id: 'E2', name: 'E2', x: 100, y: 50, isAvailable: true, amenities: ['monitor'] },
      { id: 'E3', name: 'E3', x: 150, y: 50, isAvailable: true, amenities: ['monitor'] },
      { id: 'E4', name: 'E4', x: 200, y: 50, isAvailable: true, amenities: ['monitor'] },
      
      // Row F
      { id: 'F1', name: 'F1', x: 50, y: 120, isAvailable: true, amenities: ['monitor'] },
      { id: 'F2', name: 'F2', x: 100, y: 120, isAvailable: true, amenities: ['monitor', 'standing'] },
      { id: 'F3', name: 'F3', x: 150, y: 120, isAvailable: true, amenities: ['monitor'] },
      { id: 'F4', name: 'F4', x: 200, y: 120, isAvailable: true, amenities: ['monitor'] },
      
      // Row G
      { id: 'G1', name: 'G1', x: 50, y: 190, isAvailable: true, amenities: ['monitor'] },
      { id: 'G2', name: 'G2', x: 100, y: 190, isAvailable: true, amenities: ['monitor'] },
      { id: 'G3', name: 'G3', x: 150, y: 190, isAvailable: false, amenities: [] },
      { id: 'G4', name: 'G4', x: 200, y: 190, isAvailable: true, amenities: ['monitor', 'standing'] },
    ],
    meetingRooms: [
      {
        id: 'mr3',
        name: 'Boardroom',
        x: 270,
        y: 50,
        width: 60,
        height: 120,
        capacity: 12,
      },
    ],
    amenities: [
      { id: 'kitchen2', type: 'kitchen', x: 280, y: 320 },
      { id: 'bathroom2', type: 'bathroom', x: 50, y: 320 },
      { id: 'printer2', type: 'printer', x: 150, y: 320 },
    ],
  },
];