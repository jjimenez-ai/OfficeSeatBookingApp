import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';
import { Stack } from 'expo-router';
import { Calendar, MapPin, Users, Wifi, Monitor } from 'lucide-react-native';
import { useBookings } from '@/hooks/booking-store';
import { floors, type Seat } from '@/mocks/office-data';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const [selectedFloor, setSelectedFloor] = useState(0);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const { bookings, bookSeat, cancelBooking } = useBookings();

  const currentFloor = floors[selectedFloor];

  const getSeatStatus = (seat: Seat) => {
    const booking = bookings.find(
      b => b.seatId === seat.id && b.date === selectedDate && b.status === 'active'
    );
    
    if (booking?.userId === 'current-user') return 'booked-by-you';
    if (booking) return 'occupied';
    if (seat.isAvailable) return 'available';
    return 'unavailable';
  };

  const handleSeatPress = (seat: Seat) => {
    const status = getSeatStatus(seat);
    
    if (status === 'booked-by-you') {
      Alert.alert(
        'Cancel Booking',
        `Cancel your booking for ${seat.name}?`,
        [
          { text: 'No', style: 'cancel' },
          {
            text: 'Yes',
            style: 'destructive',
            onPress: () => {
              const booking = bookings.find(
                b => b.seatId === seat.id && b.date === selectedDate && b.userId === 'current-user'
              );
              if (booking) cancelBooking(booking.id);
            }
          }
        ]
      );
    } else if (status === 'available') {
      Alert.alert(
        'Book Seat',
        `Book ${seat.name} for ${selectedDate}?`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Book',
            onPress: () => bookSeat(seat.id, selectedDate, 'current-user')
          }
        ]
      );
    } else if (status === 'occupied') {
      Alert.alert('Seat Unavailable', 'This seat is already booked for the selected date.');
    }
  };

  const getSeatColor = (status: string) => {
    switch (status) {
      case 'available': return '#10B981';
      case 'occupied': return '#EF4444';
      case 'booked-by-you': return '#3B82F6';
      case 'unavailable': return '#9CA3AF';
      default: return '#9CA3AF';
    }
  };

  const renderSeat = (seat: Seat) => {
    const status = getSeatStatus(seat);
    
    return (
      <TouchableOpacity
        key={seat.id}
        style={[
          styles.seat,
          {
            left: seat.x,
            top: seat.y,
            backgroundColor: getSeatColor(status),
          }
        ]}
        onPress={() => handleSeatPress(seat)}
        disabled={status === 'unavailable'}
      >
        <Text style={styles.seatText}>{seat.name}</Text>
        {seat.amenities.includes('monitor') && (
          <Monitor size={8} color="white" style={styles.amenityIcon} />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <>
      <Stack.Screen options={{ title: 'Book a Seat' }} />
      <View style={styles.container}>
        {/* Date Selector */}
        <View style={styles.dateSelector}>
          <Calendar size={20} color="#6B7280" />
          <Text style={styles.dateText}>Today, {new Date().toLocaleDateString()}</Text>
        </View>

        {/* Floor Selector */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.floorSelector}>
          {floors.map((floor, index) => (
            <TouchableOpacity
              key={floor.id}
              style={[
                styles.floorTab,
                selectedFloor === index && styles.floorTabActive
              ]}
              onPress={() => setSelectedFloor(index)}
            >
              <Text style={[
                styles.floorTabText,
                selectedFloor === index && styles.floorTabTextActive
              ]}>
                {floor.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Legend */}
        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#10B981' }]} />
            <Text style={styles.legendText}>Available</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#3B82F6' }]} />
            <Text style={styles.legendText}>Your Booking</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#EF4444' }]} />
            <Text style={styles.legendText}>Occupied</Text>
          </View>
        </View>

        {/* Floor Plan */}
        <ScrollView style={styles.floorPlanContainer} showsVerticalScrollIndicator={false}>
          <View style={[styles.floorPlan, { width: currentFloor.width, height: currentFloor.height }]}>
            {/* Render meeting rooms */}
            {currentFloor.meetingRooms.map(room => (
              <View
                key={room.id}
                style={[
                  styles.meetingRoom,
                  {
                    left: room.x,
                    top: room.y,
                    width: room.width,
                    height: room.height,
                  }
                ]}
              >
                <Text style={styles.meetingRoomText}>{room.name}</Text>
                <Users size={12} color="#6B7280" />
              </View>
            ))}

            {/* Render seats */}
            {currentFloor.seats.map(renderSeat)}

            {/* Render amenities */}
            {currentFloor.amenities.map(amenity => (
              <View
                key={amenity.id}
                style={[
                  styles.amenity,
                  {
                    left: amenity.x,
                    top: amenity.y,
                  }
                ]}
              >
                {amenity.type === 'kitchen' && <Text style={styles.amenityText}>🍽️</Text>}
                {amenity.type === 'bathroom' && <Text style={styles.amenityText}>🚻</Text>}
                {amenity.type === 'printer' && <Text style={styles.amenityText}>🖨️</Text>}
              </View>
            ))}
          </View>
        </ScrollView>

        {/* Stats */}
        <View style={styles.stats}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {currentFloor.seats.filter(s => getSeatStatus(s) === 'available').length}
            </Text>
            <Text style={styles.statLabel}>Available</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {currentFloor.seats.filter(s => getSeatStatus(s) === 'occupied').length}
            </Text>
            <Text style={styles.statLabel}>Occupied</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {currentFloor.seats.filter(s => getSeatStatus(s) === 'booked-by-you').length}
            </Text>
            <Text style={styles.statLabel}>Your Bookings</Text>
          </View>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  dateSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    gap: 8,
  },
  dateText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  floorSelector: {
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  floorTab: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginHorizontal: 4,
  },
  floorTabActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#3B82F6',
  },
  floorTabText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  floorTabTextActive: {
    color: '#3B82F6',
    fontWeight: '600',
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 12,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: 12,
    color: '#6B7280',
  },
  floorPlanContainer: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  floorPlan: {
    backgroundColor: 'white',
    margin: 16,
    borderRadius: 12,
    position: 'relative',
    minHeight: 400,
  },
  seat: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  seatText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '600',
  },
  amenityIcon: {
    position: 'absolute',
    top: 2,
    right: 2,
  },
  meetingRoom: {
    position: 'absolute',
    backgroundColor: '#F3F4F6',
    borderWidth: 2,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
  },
  meetingRoomText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
  },
  amenity: {
    position: 'absolute',
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  amenityText: {
    fontSize: 20,
  },
  stats: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
});