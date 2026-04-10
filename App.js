import React from 'react';
import { View, Button, Alert } from 'react-native';
import * as Calendar from 'expo-calendar';

export default function App() {

  // Fungsi untuk membuat reminder tugas
  const createReminder = async () => {
    try {
      // Request permission kalender
      const { status } = await Calendar.requestCalendarPermissionsAsync();

      if (status !== 'granted') {
        Alert.alert('Permission ditolak!');
        return;
      }

      // Ambil daftar kalender
      const calendars = await Calendar.getCalendarsAsync();

      // Cari kalender yang bisa digunakan (tidak read-only)
      const defaultCalendar = calendars.find(
        (cal) => cal.allowsModifications === true
      );

      // Jika tidak ada kalender valid
      if (!defaultCalendar) {
        Alert.alert('Tidak ada kalender yang tersedia');
        return;
      }

      // Set waktu (besok jam 23:59)
      let startDate = new Date();
      startDate.setDate(startDate.getDate() + 1);
      startDate.setHours(23, 59, 0);

      let endDate = new Date(startDate);
      endDate.setHours(23, 59, 59);

      // Buat event di kalender
      await Calendar.createEventAsync(defaultCalendar.id, {
        title: 'Deadline Tugas',
        startDate: startDate,
        endDate: endDate,
        notes: 'Jangan lupa dikerjakan!',
        timeZone: 'Asia/Jakarta',
      });

      // Notifikasi sukses
      Alert.alert('Reminder berhasil dibuat!');

    } catch (error) {
      console.log(error);
      Alert.alert('Terjadi kesalahan!');
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button 
        title="Tambah Reminder Tugas" 
        onPress={createReminder} 
      />
    </View>
  );
}