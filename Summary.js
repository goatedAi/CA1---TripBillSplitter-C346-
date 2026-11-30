import React from 'react';
import { View, Text, FlatList, StyleSheet, Image } from 'react-native';
import { trips } from './Data.js';

const Summary = ({ route }) => {
  let tripIndex = 0;
  for (let i = 0; i < trips.length; i++) {
    if (trips[i].key === route.params.tripKey) {
      tripIndex = i;
    }
  }
  let trip = trips[tripIndex];

  let total = 0;
  for (let i = 0; i < trip.data.length; i++) {
    total = total + trip.data[i].amount;
  }

  let categories = [];
  for (let i = 0; i < trip.data.length; i++) {
    let expense = trip.data[i];
    let found = false;
    for (let c = 0; c < categories.length; c++) {
      if (categories[c].name === expense.category) {
        categories[c].total = categories[c].total + expense.amount;
        found = true;
      }
    }
    if (found === false) {
      categories.push({ name: expense.category, total: expense.amount });
    }
  }

  let categoryRows = [];
  for (let c = 0; c < categories.length; c++) {
    let percent = (categories[c].total / total) * 100;
    categoryRows.push(
      <View key={categories[c].name} style={styles.categoryRow}>
        <Text style={styles.categoryName}>{categories[c].name}</Text>
        <Text style={styles.categoryAmount}>
          ${categories[c].total.toFixed(2)} · {percent.toFixed(0)}%
        </Text>
      </View>
    );
  }

  let balances = [];
  for (let p = 0; p < trip.people.length; p++) {
    let person = trip.people[p];
    let paid = 0;
    let share = 0;

    for (let e = 0; e < trip.data.length; e++) {
      let expense = trip.data[e];
      if (expense.paidBy === person.key) {
        paid = paid + expense.amount;
      }
      for (let s = 0; s < expense.splitAmong.length; s++) {
        if (expense.splitAmong[s] === person.key) {
          share = share + expense.amount / expense.splitAmong.length;
        }
      }
    }

    balances.push({
      key: person.key,
      name: person.name,
      paid: paid,
      share: share,
      balance: paid - share,
    });
  }

  let owes = [];
  let getsBack = [];
  for (let i = 0; i < balances.length; i++) {
    if (balances[i].balance < -0.01) {
      owes.push({ name: balances[i].name, amount: -balances[i].balance });
    } else if (balances[i].balance > 0.01) {
      getsBack.push({ name: balances[i].name, amount: balances[i].balance });
    }
  }

  let payments = [];
  let i = 0;
  let j = 0;
  while (i < owes.length && j < getsBack.length) {
    let pay = owes[i].amount;
    if (getsBack[j].amount < pay) {
      pay = getsBack[j].amount;
    }

    payments.push({
      key: 'pay' + payments.length,
      text: owes[i].name + ' pays ' + getsBack[j].name,
      amount: pay,
    });

    owes[i].amount = owes[i].amount - pay;
    getsBack[j].amount = getsBack[j].amount - pay;

    if (owes[i].amount < 0.01) {
      i++;
    }
    if (getsBack[j].amount < 0.01) {
      j++;
    }
  }

  const renderBalance = ({ item }) => {
    let result = 'Settled up';
    let colour = '#6B7280';
    if (item.balance > 0.01) {
      result = 'Gets back $' + item.balance.toFixed(2);
      colour = '#15803D';
    } else if (item.balance < -0.01) {
      result = 'Owes $' + (-item.balance).toFixed(2);
      colour = '#DC2626';
    }

    return (
      <View style={styles.row}>
        <View style={styles.rowLeft}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.subText}>
            Paid ${item.paid.toFixed(2)} · Share ${item.share.toFixed(2)}
          </Text>
        </View>
        <Text style={[styles.result, { color: colour }]}>{result}</Text>
      </View>
    );
  };

  const renderPayment = ({ item }) => {
    return (
      <View style={styles.row}>
        <Text style={styles.name}>{item.text}</Text>
        <Text style={styles.payAmount}>${item.amount.toFixed(2)}</Text>
      </View>
    );
  };

  let photo = null;
  if (trip.image !== null) {
    photo = (
      <View style={styles.photoBox}>
        <Image source={trip.image} style={styles.photo} resizeMode="cover" />
        <View style={styles.photoShade} />
      </View>
    );
  }

  if (total === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.topShadow}>
          <View style={[styles.topCard, { backgroundColor: trip.bgcolor }]}>
            {photo}
            <Text style={styles.topTitle}>{trip.title}</Text>
          </View>
        </View>
        <Text style={styles.emptyText}>No expenses yet. Add one to see who owes whom.</Text>
      </View>
    );
  }

  let paymentsList = <Text style={styles.emptyText}>Everyone is settled up!</Text>;
  if (payments.length > 0) {
    paymentsList = (
      <FlatList data={payments} renderItem={renderPayment} contentContainerStyle={styles.list} />
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.topShadow}>
        <View style={[styles.topCard, { backgroundColor: trip.bgcolor }]}>
          {photo}
          <Text style={styles.topTitle}>{trip.title}</Text>
          <Text style={styles.topTotal}>Total trip cost: ${total.toFixed(2)}</Text>
          <Text style={styles.topCount}>
            {trip.people.length} members · {trip.data.length} expenses
          </Text>
        </View>
      </View>

      <Text style={styles.heading}>Spending by category</Text>
      <View style={styles.categoryCard}>{categoryRows}</View>

      <Text style={styles.heading}>Balances</Text>
      <FlatList data={balances} renderItem={renderBalance} contentContainerStyle={styles.list} />

      <Text style={styles.heading}>Who pays whom</Text>
      {paymentsList}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F3F4F8',
  },
  topShadow: {
    borderRadius: 18,
    boxShadow: '0 6px 16px rgba(28, 35, 51, 0.18)',
  },
  topCard: {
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
  topTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
  },
  topTotal: {
    fontSize: 24,
    fontWeight: '800',
    color: 'white',
    marginTop: 8,
  },
  topCount: {
    fontSize: 13,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.85)',
    marginTop: 4,
    letterSpacing: 0.3,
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
    paddingBottom: 12,
  },
  categoryCard: {
    backgroundColor: 'white',
    borderRadius: 14,
    marginTop: 10,
    paddingVertical: 8,
    paddingHorizontal: 16,
    boxShadow: '0 4px 14px rgba(28, 35, 51, 0.08)',
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  categoryName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1C2333',
  },
  categoryAmount: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1C2333',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 14,
    marginTop: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    boxShadow: '0 4px 14px rgba(28, 35, 51, 0.08)',
  },
  rowLeft: {
    flex: 1,
    marginRight: 12,
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1C2333',
  },
  subText: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },
  result: {
    fontSize: 15,
    fontWeight: '700',
  },
  payAmount: {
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

export default Summary;
