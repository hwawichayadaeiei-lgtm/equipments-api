export type Room = 'R301' | 'R302' | 'R401' | 'R402';

export interface Booking {
  id: number;
  room: Room;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
}

// ข้อมูลการจองเริ่มต้น 10 รายการ
export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'Alice', date: '2026-12-12', startHour: 9, hours: 2 },
  { id: 2, room: 'R302', bookedBy: 'Bob', date: '2026-12-12', startHour: 10, hours: 1 },
  { id: 3, room: 'R401', bookedBy: 'Charlie', date: '2026-12-13', startHour: 13, hours: 2 },
  { id: 4, room: 'R402', bookedBy: 'David', date: '2026-12-13', startHour: 14, hours: 3 },
  { id: 5, room: 'R301', bookedBy: 'Emma', date: '2026-12-14', startHour: 8, hours: 1 },
  { id: 6, room: 'R302', bookedBy: 'Frank', date: '2026-12-14', startHour: 11, hours: 2 },
  { id: 7, room: 'R401', bookedBy: 'Grace', date: '2026-12-15', startHour: 15, hours: 1 },
  { id: 8, room: 'R402', bookedBy: 'Henry', date: '2026-12-15', startHour: 16, hours: 2 },
  { id: 9, room: 'R301', bookedBy: 'Ivy', date: '2026-12-16', startHour: 10, hours: 4 },
  { id: 10, room: 'R302', bookedBy: 'Jack', date: '2026-12-16', startHour: 12, hours: 1 },
];
