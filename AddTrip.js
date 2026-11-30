import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, ToastAndroid, StyleSheet, ScrollView, Image } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { trips, countries } from './Data.js';

const AddTrip = ({ navigation }) => {
  const [country, setCountry] = useState(countries[0].key);
  const [otherCountry, setOtherCountry] = useState('');
  const [colour, setColour] = useState('#2F80D1');

  const keyIsUsed = (key) => {
    for (let i = 0; i < trips.length; i++) {
      if (trips[i].key === key) {
        return true;
      }
    }
    return false;
  };

  let countryItems = [];
  for (let i = 0; i < countries.length; i++) {
    countryItems.push(
      <Picker.Item key={countries[i].key} label={countries[i].key} value={countries[i].key} />
    );
  }

  let title = country;
  if (country === 'Others') {
    title = otherCountry;
  }

  let image = null;
  for (let i = 0; i < countries.length; i++) {
    if (countries[i].key === title) {
      image = countries[i].image;
    }
  }

  let otherInput = null;
  if (country === 'Others') {
    otherInput = (
      <View>
        <Text style={styles.label}>Country name:</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. France"
          value={otherCountry}
          onChangeText={(text) => setOtherCountry(text)}
        />
      </View>
    );
  }

  let previewTitle = title;
  if (title === '') {
    previewTitle = 'Country name';
  }

  let photo = null;
  let photoText = 'No photo for this country, so the trip uses the colour you pick.';
  if (image !== null) {
    photo = (
      <View style={styles.photoBox}>
        <Image source={image} style={styles.photo} resizeMode="cover" />
        <View style={styles.photoShade} />
      </View>
    );
    photoText = 'The ' + title + ' photo will be the trip background.';
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Country:</Text>
        <View style={styles.pickerBox}>
          <Picker selectedValue={country} onValueChange={(value) => setCountry(value)}>
            {countryItems}
            <Picker.Item label="Others" value="Others" />
          </Picker>
        </View>

        {otherInput}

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

        <View style={styles.previewShadow}>
          <View style={[styles.preview, { backgroundColor: colour }]}>
            {photo}
            <Text style={styles.previewText}>{previewTitle}</Text>
          </View>
        </View>
        <Text style={styles.photoHint}>{photoText}</Text>
      </View>

      <View style={styles.buttonRow}>
        <View style={styles.button}>
          <Button
            title="Add Trip"
            color={colour}
            onPress={() => {
              if (title === '') {
                Alert.alert('Please enter a country name');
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
                image: image,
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
  previewShadow: {
    marginTop: 20,
    borderRadius: 18,
    boxShadow: '0 6px 16px rgba(28, 35, 51, 0.18)',
  },
  preview: {
    height: 130,
    justifyContent: 'flex-end',
    padding: 18,
    borderRadius: 18,
    overflow: 'hidden',
  },
  photoBox: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  photoShade: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
  },
  previewText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
  },
  photoHint: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 10,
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
