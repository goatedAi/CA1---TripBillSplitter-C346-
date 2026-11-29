import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, ToastAndroid, StyleSheet, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { trips } from './Data.js';

const AddTrip = ({ navigation }) => {
  const [title, setTitle] = useState('');
  const [colour, setColour] = useState('#2F80D1');

  const keyIsUsed = (key) => {
    for (let i = 0; i < trips.length; i++) {
      if (trips[i].key === key) {
        return true;
      }
    }
    return false;
  };

  let previewTitle = title;
  if (title === '') {
    previewTitle = 'Trip name';
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Trip name:</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Bali Trip"
          value={title}
          onChangeText={(text) => setTitle(text)}
        />

        <Text style={styles.label}>Colour:</Text>
        <View style={styles.pickerBox}>
          <Picker selectedValue={colour} onValueChange={(value) => setColour(value)}>
            <Picker.Item label="Blue" value="#2F80D1" />
            <Picker.Item label="Orange" value="#E8501E" />
            <Picker.Item label="Green" value="#2E9E5B" />
            <Picker.Item label="Purple" value="#7C3AED" />
            <Picker.Item label="Pink" value="#D81B60" />
          </Picker>
        </View>

        <View style={[styles.preview, { backgroundColor: colour }]}>
          <Text style={styles.previewText}>{previewTitle}</Text>
        </View>
      </View>

      <View style={styles.buttonRow}>
        <View style={styles.button}>
          <Button
            title="Add Trip"
            color={colour}
            onPress={() => {
              if (title === '') {
                Alert.alert('Please enter a trip name');
                return;
              }

              let num = 1;
              while (keyIsUsed('t' + num)) {
                num = num + 1;
              }

              let trip = {
                key: 't' + num,
                title: title,
                bgcolor: colour,
                people: [],
                data: [],
              };
              trips.push(trip);
              ToastAndroid.show('Trip added! Tap Members to add people.', ToastAndroid.SHORT);
              navigation.navigate('Home');
            }}
          />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 16,
    backgroundColor: '#F3F4F8',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 18,
    boxShadow: '0 4px 14px rgba(28, 35, 51, 0.08)',
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1C2333',
    marginTop: 14,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E3E6EE',
    backgroundColor: '#F8F9FC',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#1C2333',
  },
  pickerBox: {
    borderWidth: 1,
    borderColor: '#E3E6EE',
    backgroundColor: '#F8F9FC',
    borderRadius: 10,
    overflow: 'hidden',
  },
  preview: {
    marginTop: 20,
    padding: 18,
    borderRadius: 18,
    boxShadow: '0 6px 16px rgba(28, 35, 51, 0.18)',
  },
  previewText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  button: {
    flex: 1,
    borderRadius: 10,
    overflow: 'hidden',
  },
});

export default AddTrip;
