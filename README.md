# Trip Bill Splitter

A React Native (Expo) app for splitting shared trip costs among friends.
Log who paid for what and who shared it, then tap **Settle Up** to see who owes whom.

Built for C346 CA1.

---

## Features

### Core
- **Trips list:** Home shows every trip in a `SectionList`. Each trip is a coloured section with its total, member count and expense count.
- **Add an expense:** description, amount, who paid, who shares it, and category.
- **Edit an expense:** every field is pre-filled. **Save** updates the expense, and **Delete** asks *Yes / No* first.
- **Settle Up (summary):** for one trip, shows the total cost, spending by category, what each person paid, their share, and whether they get money back or owe.

### Extra features
1. **Multiple trips:** add a new trip with a name and colour, and see a live preview of its header.
2. **Manage members:** add and remove people for each trip. You can't remove someone who paid for or shares an expense, because that would break the maths.
3. **Choose who shares each expense:** tap people in or out of each expense. The form shows the live result, e.g. *"Split 2 ways · $45.00 each"*.
4. **Who pays whom:** Settle Up works out the payments needed to settle the trip, e.g. *"Bob pays Alice $40.00"*.
5. **Validation and feedback:** alerts catch empty or invalid input (such as an amount of `abc` or `0`), and toasts confirm each action.
6. **Category on each expense:** every row on Home shows its category, e.g. *"Food · Paid by Bob · split 3 ways"*.
7. **Spending by category:** Settle Up groups the trip's expenses by category and shows each total and its share of the trip, e.g. *"Accommodations $300.00 · 71%"*.

---

## Screens

| Screen | File | What it does |
|---|---|---|
| Home | `Home.js` | Lists all trips and their expenses. Each trip header has **+ Expense**, **Members** and **Settle Up** buttons |
| Add Trip | `AddTrip.js` | Creates a new trip with a name and colour |
| Add Expense | `Add.js` | Adds an expense to a trip |
| Edit Expense | `Edit.js` | Edits or deletes an expense |
| Settle Up | `Summary.js` | Shows spending by category, balances, and who pays whom for a trip |
| Members | `Members.js` | Adds and removes people in a trip |

---

## How to run

1. Install the packages:
   ```
   npm install
   ```
2. Start the app on the Android emulator:
   ```
   npm run android
   ```
   Or run `npx expo start` and scan the QR code with **Expo Go** on your phone.

---

## How Settle Up works

For each person in the trip:

1. **Paid:** add up every expense they paid for.
2. **Share:** for every expense they share, add `amount ÷ number of people sharing it`.
3. **Balance = paid − share.** A positive balance means they **get money back**. A negative one means they **owe**.

**Who pays whom:** people who owe are matched with people who get money back. Each payment is the smaller of the two amounts, and the loop moves on as each person is settled.

### Worked example (the demo data, Bangkok Trip)

| Expense | Amount | Paid by | Shared by |
|---|---|---|---|
| Hotel (2 nights) | $300.00 | Alice | Alice, Bob, Cara |
| Dinner | $90.00 | Bob | Alice, Bob, Cara |
| Grab ride | $30.00 | Cara | Alice, Cara |

| Person | Paid | Share | Balance |
|---|---|---|---|
| Alice | $300.00 | $100 + $30 + $15 = $145.00 | **Gets back $155.00** |
| Bob | $90.00 | $100 + $30 = $130.00 | **Owes $40.00** |
| Cara | $30.00 | $100 + $30 + $15 = $145.00 | **Owes $115.00** |

The balances add up to 0 (155 − 40 − 115), which shows the maths is correct.
**Result:** Bob pays Alice $40.00, and Cara pays Alice $115.00.

**Spending by category:** Accommodations $300.00 (71%), Food $90.00 (21%) and Transport $30.00 (7%). Each percentage is rounded to a whole number, so they can add up to 99% or 101%.

---

## Project structure

```
App.js          Shows <Navigation />
Navigation.js   Stack navigator with all 6 screens and the header style
Data.js         Shared trips array, plus the personName() helper
Home.js         Trips SectionList
AddTrip.js      Add a trip
Add.js          Add an expense
Edit.js         Edit or delete an expense
Summary.js      Settle Up
Members.js      Manage members
```

### Data format (`Data.js`)

```js
{
  key: 't1',
  title: 'Bangkok Trip',
  bgcolor: '#2F80D1',
  people: [ { key: 'p1', name: 'Alice' }, ... ],
  data: [
    {
      key: 'e1',
      description: 'Hotel (2 nights)',
      amount: 300,
      paidBy: 'p1',
      splitAmong: ['p1', 'p2', 'p3'],
      category: 'Accommodations',
    },
    ...
  ],
}
```

Expenses store people by their **key**, such as `'p1'`, not by name. Every screen imports the same `trips` array and changes it directly. Each screen finds the trip it needs from the `tripKey` route parameter.

---

## Built with

- **Expo** (SDK 58) and **React Native**
- **React Navigation:** `@react-navigation/native` and `@react-navigation/native-stack`
- **`@react-native-picker/picker`** for the *Paid by*, *Category* and *Colour* dropdowns
- React Native components: `View`, `Text`, `TextInput`, `Button`, `TouchableOpacity`, `ScrollView`, `FlatList`, `SectionList`, `Alert`, `ToastAndroid`, `StyleSheet`
- `useState` for the form inputs

---

## Notes and limitations

- **Data is not saved.** Trips and expenses are kept in memory, so closing the app resets them to the demo data.
- **Use "Done" to leave the Members screen.** Done refreshes Home's member count. The back arrow is hidden on that screen for this reason.
- **Toasts are Android only.** `ToastAndroid` messages don't appear on iOS.
