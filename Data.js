const trips = [
  {
    key: 't1',
    title: 'Bangkok Trip',
    bgcolor: '#2F80D1',
    people: [
      { key: 'p1', name: 'Alice' },
      { key: 'p2', name: 'Bob' },
      { key: 'p3', name: 'Cara' },
    ],
    data: [
      {
        key: 'e1',
        description: 'Hotel (2 nights)',
        amount: 300,
        paidBy: 'p1',
        splitAmong: ['p1', 'p2', 'p3'],
        category: 'Accommodations',
      },
      {
        key: 'e2',
        description: 'Dinner',
        amount: 90,
        paidBy: 'p2',
        splitAmong: ['p1', 'p2', 'p3'],
        category: 'Food',
      },
      {
        key: 'e3',
        description: 'Grab ride',
        amount: 30,
        paidBy: 'p3',
        splitAmong: ['p1', 'p3'],
        category: 'Transport',
      },
    ],
  },

  {
    key: 't2',
    title: 'Tokyo Trip',
    bgcolor: '#E8501E',
    people: [
      { key: 'p4', name: 'Dan' },
      { key: 'p5', name: 'Eve' },
      { key: 'p6', name: 'Farah' },
    ],
    data: [
      {
        key: 'e4',
        description: 'Ramen',
        amount: 45,
        paidBy: 'p4',
        splitAmong: ['p4', 'p5', 'p6'],
        category: 'Food',
      },
      {
        key: 'e5',
        description: 'Train passes',
        amount: 120,
        paidBy: 'p5',
        splitAmong: ['p4', 'p5', 'p6'],
        category: 'Transport',
      },
    ],
  },
];

const personName = (people, key) => {
  for (let i = 0; i < people.length; i++) {
    if (people[i].key === key) {
      return people[i].name;
    }
  }
  return 'Unknown';
};

export { trips, personName };
