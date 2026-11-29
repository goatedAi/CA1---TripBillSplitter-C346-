import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, ToastAndroid, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { trips } from './Data.js';

const Edit = ({ navigation, route }) => {
  let tripIndex = 0;
  for (let i = 0; i < trips.length; i++) {
    if (trips[i].key === route.params.tripKey) {
      tripIndex = i;
    }
  }
  let trip = trips[tripIndex];
  let item = trip.data[route.params.index];
  if (item === undefined) {
    item = { key: '', description: '', amount: 0, paidBy: '', splitAmong: [], category: 'Food' };
  }

  const [desc, setDesc] = useState(item.description);
  const [amount, setAmount] = useState(item.amount.toFixed(2));
  const [paidBy, setPaidBy] = useState(item.paidBy);
  const [category, setCategory] = useState(item.category);
  const [splitAmong, setSplitAmong] = useState(item.splitAmong);

  let peopleItems = [];
  for (let i = 0; i < trip.people.length; i++) {
    peopleItems.push(
      <Picker.Item key={trip.people[i].key} label={trip.people[i].name} value={trip.people[i].key} />
    );
  }

  const isSharing = (personKey) => {
    for (let i = 0; i < splitAmong.length; i++) {
      if (splitAmong[i] === personKey) {
        return true;
      }
    }
    return false;
  };

  const toggleShare = (personKey) => {
    let newList = [];
    let found = false;
    for (let i = 0; i < splitAmong.length; i++) {
      if (splitAmong[i] === personKey) {
        found = true;
      } else {
        newList.push(splitAmong[i]);
      }
    }
    if (found === false) {
      newList.push(personKey);
    }
    setSplitAmong(newList);
  };

  let shareButtons = [];
  for (let i = 0; i < trip.people.length; i++) {
    let person = trip.people[i];
    let rowColour = '#F8F9FC';
    let textColour = '#1C2333';
    let statusText = 'Not sharing';
    if (isSharing(person.key)) {
      rowColour = trip.bgcolor;
      textColour = 'white';
      statusText = 'Sharing ✓';
    }
    shareButtons.push(
      <TouchableOpacity
        key={person.key}
        style={[styles.shareRow, { backgroundColor: rowColour, borderColor: rowColour }]}
        onPress={() => toggleShare(person.key)}>
        <Text style={[styles.shareName, { color: textColour }]}>{person.name}</Text>
        <Text style={[styles.shareStatus, { color: textColour }]}>{statusText}</Text>
      </TouchableOpacity>
    );
  }

  let splitText = 'Tap the people who share this expense';
  if (splitAmong.length > 0) {
    splitText = 'Split ' + splitAmong.length + ' ways';
    if (splitAmong.length === 1) {
      splitText = 'Split 1 way';
    }
    if (amount !== '' && !isNaN(Number(amount)) && Number(amount) > 0) {
      splitText = splitText + ' · $' + (Number(amount) / splitAmong.length).toFixed(2) + ' each';
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.tripText}>Trip: {trip.title}</Text>

        <Text style={styles.label}>Description:</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Dinner"
          value={desc}
          onChangeText={(text) => setDesc(text)}
        />

        <Text style={styles.label}>Amount ($):</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 90"
          keyboardType="decimal-pad"
          value={amount}
          onChangeText={(text) => setAmount(text)}
        />

        <Text style={styles.label}>Paid by:</Text>
        <View style={styles.pickerBox}>
          <Picker selectedValue={paidBy} onValueChange={(value) => setPaidBy(value)}>
            {peopleItems}
          </Picker>
        </View>

        <Text style={styles.label}>Split among:</Text>
        {shareButtons}
        <Text style={styles.shareHint}>{splitText}</Text>

        <Text style={styles.label}>Category:</Text>
        <View style={styles.pickerBox}>
          <Picker selectedValue={category} onValueChange={(value) => setCategory(value)}>
            <Picker.Item label="Food" value="Food" />
            <Picker.Item label="Transport" value="Transport" />
            <Picker.Item label="Accommodations" value="Accommodations" />
            <Picker.Item label="Activities" value="Activities" />
            <Picker.Item label="Shopping" value="Shopping" />
            <Picker.Item label="Others" value="Others" />
          </Picker>
        </View>
      </View>

      <View style={styles.buttonRow}>
        <View style={styles.button}>
          <Button
            title="Save"
            color={trip.bgcolor}
            onPress={() => {
              if (desc === '') {
                Alert.alert('Please enter a description');
                return;
              }
              if (amount === '' || isNaN(Number(amount)) || Number(amount) <= 0) {
                Alert.alert('Please enter an amount more than 0');
                return;
              }
              if (splitAmong.length === 0) {
                Alert.alert('Please choose at least one person to split with');
                return;
              }

              item.description = desc;
              item.amount = Number(amount);
              item.paidBy = paidBy;
              item.category = category;
              item.splitAmong = splitAmong;
              ToastAndroid.show('Expense saved!', ToastAndroid.SHORT);
              navigation.navigate('Home');
            }}
          />
        </View>

        <View style={styles.button}>
          <Button
            title="Delete"
            color="#DC2626"
            onPress={() => {
              Alert.alert('Are you sure you want to delete this expense?', '', [
                {
                  text: 'Yes',
                  onPress: () => {
                    trips[tripIndex].data.splice(route.params.index, 1);
                    ToastAndroid.show('Expense deleted!', ToastAndroid.SHORT);
                    navigation.navigate('Home');
                  },
                },
                { text: 'No' },
              ]);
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
  tripText: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '600',
    letterSpacing: 0.3,
    marginBottom: 4,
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
  shareRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  shareName: {
    fontSize: 16,
    fontWeight: '700',
  },
  shareStatus: {
    fontSize: 13,
    fontWeight: '600',
  },
  shareHint: {
    fontSize: 13,
    color: '#6B7280',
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

export default Edit;
