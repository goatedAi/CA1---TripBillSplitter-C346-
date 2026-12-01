import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Button, SectionList, StyleSheet, Text, TouchableOpacity, View, Image, TextInput } from 'react-native';
import { trips, personName } from './Data.js';

const Home = ({ navigation }) => {
  const [search, setSearch] = useState('');

  const tripTotal = (expenses) => {
    let total = 0;
    for (let i = 0; i < expenses.length; i++) {
      total = total + expenses[i].amount;
    }
    return total;
  };

  const renderItem = ({ item, index, section }) => {
    let splitText = 'split ' + item.splitAmong.length + ' ways';
    if (item.splitAmong.length === 1) {
      splitText = 'split 1 way';
    }

    return (
      <TouchableOpacity
        style={[styles.item, { borderLeftColor: section.bgcolor }]}
        onPress={() =>
          navigation.navigate('Edit', {
            tripKey: section.key,
            index: index,
          })
        }>
        <View style={styles.itemLeft}>
          <Text style={styles.itemText}>{item.description}</Text>
          <Text style={styles.itemSubText}>
            {item.category} · Paid by {personName(section.people, item.paidBy)} · {splitText}
          </Text>
        </View>
        <Text style={styles.itemAmount}>${item.amount.toFixed(2)}</Text>
      </TouchableOpacity>
    );
  };

  const renderSectionHeader = ({ section }) => {
    let emptyText = null;
    if (section.data.length === 0) {
      emptyText = <Text style={styles.headerEmpty}>No expenses yet. Tap + Expense to start.</Text>;
    }

    let photo = null;
    if (section.image !== null) {
      photo = (
        <View style={styles.photoBox}>
          <Image source={section.image} style={styles.photo} resizeMode="cover" />
          <View style={styles.photoShade} />
        </View>
      );
    }

    return (
      <View style={styles.headerShadow}>
        <View style={[styles.header, { backgroundColor: section.bgcolor }]}>
          {photo}
          <View style={styles.headerTop}>
            <Text style={styles.headerText}>{section.title}</Text>
            <Text style={styles.headerTotal}>${tripTotal(section.data).toFixed(2)}</Text>
          </View>
          <Text style={styles.headerCount}>
            {section.people.length} members · {section.data.length} expenses
          </Text>

          <View style={styles.headerButtonRow}>
            <TouchableOpacity
              style={styles.headerButton}
              onPress={() => navigation.navigate('Add', { tripKey: section.key })}>
              <Text style={styles.headerButtonText}>+ Expense</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.headerButton}
              onPress={() => navigation.navigate('Members', { tripKey: section.key })}>
              <Text style={styles.headerButtonText}>Members</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.headerButton}
              onPress={() => navigation.navigate('Summary', { tripKey: section.key })}>
              <Text style={styles.headerButtonText}>Settle Up</Text>
            </TouchableOpacity>
          </View>
          {emptyText}
        </View>
      </View>
    );
  };

  let searchText = search.trim().toLowerCase();
  let shownTrips = [];
  for (let i = 0; i < trips.length; i++) {
    if (trips[i].title.toLowerCase().includes(searchText)) {
      shownTrips.push(trips[i]);
    }
  }

  let noTripsText = null;
  if (trips.length === 0) {
    noTripsText = <Text style={styles.emptyText}>No trips yet. Tap Add Trip to start.</Text>;
  } else if (shownTrips.length === 0) {
    noTripsText = <Text style={styles.emptyText}>No trips match "{search}".</Text>;
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.addButton}>
        <Button title="Add Trip" color="#1C2333" onPress={() => navigation.navigate('AddTrip')} />
      </View>
      <TextInput
        style={styles.searchBar}
        placeholder="Search trips, e.g. Japan"
        value={search}
        onChangeText={(text) => setSearch(text)}
      />
      {noTripsText}
      <SectionList
        sections={shownTrips}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        contentContainerStyle={styles.list}
        stickySectionHeadersEnabled={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F8',
  },
  addButton: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 4,
    borderRadius: 10,
    overflow: 'hidden',
  },
  searchBar: {
    marginHorizontal: 16,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#E3E6EE',
    backgroundColor: 'white',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
    color: '#1C2333',
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  headerShadow: {
    marginTop: 20,
    borderRadius: 18,
    boxShadow: '0 6px 16px rgba(28, 35, 51, 0.18)',
  },
  header: {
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
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerText: {
    flex: 1,
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
    marginRight: 10,
  },
  headerTotal: {
    fontSize: 24,
    fontWeight: '800',
    color: 'white',
  },
  headerCount: {
    fontSize: 13,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.85)',
    marginTop: 4,
    letterSpacing: 0.3,
  },
  headerButtonRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 16,
  },
  headerButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.35)',
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
  },
  headerButtonText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: 'white',
    letterSpacing: 0.3,
  },
  headerEmpty: {
    fontSize: 13,
    fontStyle: 'italic',
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    marginTop: 14,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'white',
    borderLeftWidth: 5,
    borderRadius: 14,
    marginTop: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    boxShadow: '0 4px 14px rgba(28, 35, 51, 0.08)',
  },
  itemLeft: {
    flex: 1,
    marginRight: 12,
  },
  itemText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1C2333',
  },
  itemSubText: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },
  itemAmount: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1C2333',
  },
  emptyText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 16,
  },
});

export default Home;
