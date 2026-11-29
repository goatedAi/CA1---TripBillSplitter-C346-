import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, ToastAndroid, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { trips } from './Data.js';

const Members = ({ navigation, route }) => {
  let tripIndex = 0;
  for (let i = 0; i < trips.length; i++) {
    if (trips[i].key === route.params.tripKey) {
      tripIndex = i;
    }
  }
  let trip = trips[tripIndex];

  const [name, setName] = useState('');
  const [count, setCount] = useState(trip.people.length);

  const keyIsUsed = (key) => {
    for (let i = 0; i < trips.length; i++) {
      for (let j = 0; j < trips[i].people.length; j++) {
        if (trips[i].people[j].key === key) {
          return true;
        }
      }
    }
    return false;
  };

  const isInAnExpense = (personKey) => {
    for (let i = 0; i < trip.data.length; i++) {
      if (trip.data[i].paidBy === personKey) {
        return true;
      }
      for (let s = 0; s < trip.data[i].splitAmong.length; s++) {
        if (trip.data[i].splitAmong[s] === personKey) {
          return true;
        }
      }
    }
    return false;
  };

  const renderItem = ({ item, index }) => {
    return (
      <TouchableOpacity
        style={[styles.row, { borderLeftColor: trip.bgcolor }]}
        onPress={() => {
          if (isInAnExpense(item.key)) {
            Alert.alert(item.name + ' is part of an expense. Delete that expense first.');
            return;
          }
          Alert.alert('Remove ' + item.name + '?', '', [
            {
              text: 'Yes',
              onPress: () => {
                trip.people.splice(index, 1);
                setCount(trip.people.length);
                ToastAndroid.show('Member removed', ToastAndroid.SHORT);
              },
            },
            { text: 'No' },
          ]);
        }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.removeText}>Remove</Text>
      </TouchableOpacity>
    );
  };

  let emptyText = null;
  if (trip.people.length === 0) {
    emptyText = <Text style={styles.emptyText}>No members yet. Add someone above.</Text>;
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.tripText}>
          {trip.title} · {count} members
        </Text>

        <Text style={styles.label}>Name:</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Alice"
          value={name}
          onChangeText={(text) => setName(text)}
        />

        <View style={styles.buttonRow}>
          <View style={styles.button}>
            <Button
              title="Add Member"
              color={trip.bgcolor}
              onPress={() => {
                if (name === '') {
                  Alert.alert('Please enter a name');
                  return;
                }
                for (let i = 0; i < trip.people.length; i++) {
                  if (trip.people[i].name === name) {
                    Alert.alert(name + ' is already in this trip');
                    return;
                  }
                }

                let num = 1;
                while (keyIsUsed('p' + num)) {
                  num = num + 1;
                }

                trip.people.push({ key: 'p' + num, name: name });
                setName('');
                setCount(trip.people.length);
                ToastAndroid.show('Member added', ToastAndroid.SHORT);
              }}
            />
          </View>
        </View>
      </View>

      <Text style={styles.heading}>Members (tap to remove)</Text>
      {emptyText}
      <FlatList data={trip.people} renderItem={renderItem} contentContainerStyle={styles.list} />

      <View style={styles.doneButton}>
        <Button title="Done" color="#1C2333" onPress={() => navigation.navigate('Home')} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  buttonRow: {
    flexDirection: 'row',
    marginTop: 16,
  },
  button: {
    flex: 1,
    borderRadius: 10,
    overflow: 'hidden',
  },
  doneButton: {
    marginTop: 12,
    borderRadius: 10,
    overflow: 'hidden',
  },
  heading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1C2333',
    marginTop: 22,
    marginBottom: 2,
    letterSpacing: 0.3,
  },
  list: {
    paddingBottom: 30,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    borderLeftWidth: 5,
    borderRadius: 14,
    marginTop: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    boxShadow: '0 4px 14px rgba(28, 35, 51, 0.08)',
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1C2333',
  },
  removeText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#DC2626',
    letterSpacing: 0.3,
  },
  emptyText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 16,
  },
});

export default Members;
