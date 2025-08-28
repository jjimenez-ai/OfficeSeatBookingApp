import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import createContextHook from '@nkzw/create-context-hook';

export interface Booking {
  id: string;
  seatId: string;
  userId: string;
  date: string;
  status: 'active' | 'cancelled';
  createdAt: string;
}

const STORAGE_KEY = 'office-bookings';

export const [BookingProvider, useBookings] = createContextHook(() => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load bookings from storage on init
  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsedBookings = JSON.parse(stored);
        setBookings(parsedBookings);
      } else {
        // Initialize with some sample bookings
        const sampleBookings: Booking[] = [
          {
            id: '1',
            seatId: 'A1',
            userId: 'current-user',
            date: new Date().toISOString().split('T')[0],
            status: 'active',
            createdAt: new Date().toISOString(),
          },
          {
            id: '2',
            seatId: 'B3',
            userId: 'other-user',
            date: new Date().toISOString().split('T')[0],
            status: 'active',
            createdAt: new Date().toISOString(),
          },
          {
            id: '3',
            seatId: 'C2',
            userId: 'current-user',
            date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            status: 'active',
            createdAt: new Date().toISOString(),
          },
        ];
        setBookings(sampleBookings);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(sampleBookings));
      }
    } catch (error) {
      console.error('Error loading bookings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveBookings = async (newBookings: Booking[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newBookings));
      setBookings(newBookings);
    } catch (error) {
      console.error('Error saving bookings:', error);
    }
  };

  const bookSeat = async (seatId: string, date: string, userId: string) => {
    const newBooking: Booking = {
      id: Date.now().toString(),
      seatId,
      userId,
      date,
      status: 'active',
      createdAt: new Date().toISOString(),
    };

    const updatedBookings = [...bookings, newBooking];
    await saveBookings(updatedBookings);
  };

  const cancelBooking = async (bookingId: string) => {
    const updatedBookings = bookings.map(booking =>
      booking.id === bookingId
        ? { ...booking, status: 'cancelled' as const }
        : booking
    );
    await saveBookings(updatedBookings);
  };

  const getBookingForSeat = (seatId: string, date: string) => {
    return bookings.find(
      booking => 
        booking.seatId === seatId && 
        booking.date === date && 
        booking.status === 'active'
    );
  };

  return {
    bookings,
    isLoading,
    bookSeat,
    cancelBooking,
    getBookingForSeat,
  };
});