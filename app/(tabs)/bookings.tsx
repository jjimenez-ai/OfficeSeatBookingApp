import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Stack } from 'expo-router';
import { Calendar, MapPin, Clock, X } from 'lucide-react-native';
import { useBookings } from '@/hooks/booking-store';
import { floors } from '@/mocks/office-data';

export default function BookingsScreen() {
  const { bookings, cancelBooking } = useBookings();
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('upcoming');

  const userBookings = bookings.filter(b => b.userId === 'current-user');

  const filteredBookings = userBookings.filter(booking => {
    const bookingDate = new Date(booking.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    switch (filter) {
      case 'upcoming':
        return bookingDate >= today && booking.status === 'active';
      case 'past':
        return bookingDate < today || booking.status === 'cancelled';
      case 'all':
      default:
        return true;
    }
  });

  const getSeatInfo = (seatId: string) => {
    for (const floor of floors) {
      const seat = floor.seats.find(s => s.id === seatId);
      if (seat) {
        return { seat, floor };
      }
    }
    return null;
  };

  const handleCancelBooking = (bookingId: string, seatName: string, date: string) => {
    Alert.alert(
      'Cancel Booking',
      `Are you sure you want to cancel your booking for ${seatName} on ${new Date(date).toLocaleDateString()}?`,
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes',
          style: 'destructive',
          onPress: () => cancelBooking(bookingId)
        }
      ]
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    } else {
      return date.toLocaleDateString('en-US', { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  return (
    <>
      <Stack.Screen options={{ title: 'My Bookings' }} />
      <View style={styles.container}>
        {/* Filter Tabs */}
        <View style={styles.filterContainer}>
          {(['upcoming', 'past', 'all'] as const).map((filterType) => (
            <TouchableOpacity
              key={filterType}
              style={[
                styles.filterTab,
                filter === filterType && styles.filterTabActive
              ]}
              onPress={() => setFilter(filterType)}
            >
              <Text style={[
                styles.filterTabText,
                filter === filterType && styles.filterTabTextActive
              ]}>
                {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Bookings List */}
        <ScrollView style={styles.bookingsList} showsVerticalScrollIndicator={false}>
          {filteredBookings.length === 0 ? (
            <View style={styles.emptyState}>
              <Calendar size={48} color="#9CA3AF" />
              <Text style={styles.emptyStateTitle}>No bookings found</Text>
              <Text style={styles.emptyStateText}>
                {filter === 'upcoming' 
                  ? "You don't have any upcoming bookings"
                  : filter === 'past'
                  ? "You don't have any past bookings"
                  : "You haven't made any bookings yet"
                }
              </Text>
            </View>
          ) : (
            filteredBookings.map((booking) => {
              const seatInfo = getSeatInfo(booking.seatId);
              if (!seatInfo) return null;

              const { seat, floor } = seatInfo;
              const isUpcoming = new Date(booking.date) >= new Date() && booking.status === 'active';

              return (
                <View key={booking.id} style={styles.bookingCard}>
                  <View style={styles.bookingHeader}>
                    <View style={styles.bookingInfo}>
                      <Text style={styles.seatName}>{seat.name}</Text>
                      <View style={styles.locationRow}>
                        <MapPin size={14} color="#6B7280" />
                        <Text style={styles.floorName}>{floor.name}</Text>
                      </View>
                    </View>
                    {isUpcoming && (
                      <TouchableOpacity
                        style={styles.cancelButton}
                        onPress={() => handleCancelBooking(booking.id, seat.name, booking.date)}
                      >
                        <X size={18} color="#EF4444" />
                      </TouchableOpacity>
                    )}
                  </View>

                  <View style={styles.bookingDetails}>
                    <View style={styles.detailRow}>
                      <Calendar size={16} color="#6B7280" />
                      <Text style={styles.detailText}>{formatDate(booking.date)}</Text>
                    </View>
                    <View style={styles.detailRow}>
                      <Clock size={16} color="#6B7280" />
                      <Text style={styles.detailText}>Full Day</Text>
                    </View>
                  </View>

                  {seat.amenities.length > 0 && (
                    <View style={styles.amenitiesContainer}>
                      <Text style={styles.amenitiesLabel}>Amenities:</Text>
                      <View style={styles.amenitiesList}>
                        {seat.amenities.map((amenity, index) => (
                          <View key={index} style={styles.amenityTag}>
                            <Text style={styles.amenityTagText}>
                              {amenity.charAt(0).toUpperCase() + amenity.slice(1)}
                            </Text>
                          </View>
                        ))}
                      </View>
                    </View>
                  )}

                  <View style={styles.statusContainer}>
                    <View style={[
                      styles.statusBadge,
                      booking.status === 'active' 
                        ? isUpcoming 
                          ? styles.statusActive 
                          : styles.statusCompleted
                        : styles.statusCancelled
                    ]}>
                      <Text style={[
                        styles.statusText,
                        booking.status === 'active' 
                          ? isUpcoming 
                            ? styles.statusTextActive 
                            : styles.statusTextCompleted
                          : styles.statusTextCancelled
                      ]}>
                        {booking.status === 'active' 
                          ? isUpcoming 
                            ? 'Active' 
                            : 'Completed'
                          : 'Cancelled'
                        }
                      </Text>
                    </View>
                  </View>
                </View>
              );
            })
          )}
        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  filterContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  filterTab: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginRight: 8,
  },
  filterTabActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#3B82F6',
  },
  filterTabText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  filterTabTextActive: {
    color: '#3B82F6',
    fontWeight: '600',
  },
  bookingsList: {
    flex: 1,
    padding: 16,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginTop: 16,
  },
  emptyStateText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 32,
  },
  bookingCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  bookingInfo: {
    flex: 1,
  },
  seatName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  floorName: {
    fontSize: 14,
    color: '#6B7280',
  },
  cancelButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#FEF2F2',
  },
  bookingDetails: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailText: {
    fontSize: 14,
    color: '#6B7280',
  },
  amenitiesContainer: {
    marginBottom: 12,
  },
  amenitiesLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 6,
  },
  amenitiesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  amenityTag: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  amenityTagText: {
    fontSize: 12,
    color: '#6B7280',
  },
  statusContainer: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusActive: {
    backgroundColor: '#DBEAFE',
  },
  statusCompleted: {
    backgroundColor: '#D1FAE5',
  },
  statusCancelled: {
    backgroundColor: '#FEE2E2',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  statusTextActive: {
    color: '#1D4ED8',
  },
  statusTextCompleted: {
    color: '#059669',
  },
  statusTextCancelled: {
    color: '#DC2626',
  },
});