# Trip Bill Splitter

A React Native (Expo) app for splitting shared trip costs among friends.
Log who paid for what and who shared it, then tap **Settle Up** to see who owes whom.

Built for C346 CA1.

---

## Features

### 1. Connected trip data

Trips, members and expenses are stored as three connected data sets rather than one flat list. Every **trip** holds its own **members** and **expenses**, and every expense points back to the members involved using their key: `paidBy` records who paid, and `splitAmong` records who shares the cost.

These connections are what make the app work. Each trip's costs stay separate, an expense can be split among just some of the group, and **Settle Up** follows the links to work out each member's balance and who pays whom. The links are also protected, so a member can't be removed while an expense still points to them.

### 2. Country photo backgrounds

When adding a trip, you choose its country from a dropdown of 10 destinations popular with Singapore travellers, or choose **Others** and type the name. The app matches the country to a photo in `assets/countries/`, and that photo becomes the background of the trip's header on Home and on Settle Up. If there's no photo for the country, the trip uses the plain colour you pick instead. A live preview shows the result before the trip is added.

### 3. Trip search bar

A search bar at the top of Home lets you find a trip quickly instead of scrolling through a long list. As you type, Home only shows the trips whose name contains the search text, e.g. typing `japan` shows *Japan Trip*. The search ignores capital letters and extra spaces, and shows *No trips match…* when nothing is found. Clearing the search bar shows every trip again.

---

## Screens

| Screen | File | What it does |
|---|---|---|
| Home | `Home.js` | Lists all trips and their expenses, with a search bar to find a trip by name. Each trip header has **+ Expense**, **Members** and **Settle Up** buttons |
| Add Trip | `AddTrip.js` | Creates a new trip from a country dropdown (or **Others** to type one) and a colour, with a live preview of the photo or colour |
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

### Worked example (the demo data, Thailand Trip)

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
Data.js         Shared trips and countries arrays, plus the personName() helper
Home.js         Trips SectionList and search bar
AddTrip.js      Add a trip
Add.js          Add an expense
Edit.js         Edit or delete an expense
Summary.js      Settle Up
Members.js      Manage members
assets/countries/   One photo per country, e.g. japan.jpg
```

### Data format (`Data.js`)

```js
const countries = [
  { key: 'Japan', image: require('./assets/countries/japan.jpg') },
  ...
];

{
  key: 't1',
  title: 'Thailand Trip',
  bgcolor: '#2F80D1',
  image: require('./assets/countries/thailand.jpg'),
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

A trip's `image` is either a country photo or `null`. Photos are loaded with `require`, so every photo listed in `countries` must exist in `assets/countries/` for the app to build.

---

## Built with

- **Expo** (SDK 58) and **React Native**
- **React Navigation:** `@react-navigation/native` and `@react-navigation/native-stack`
- **`@react-native-picker/picker`** for the *Country*, *Colour*, *Paid by* and *Category* dropdowns
- React Native components: `View`, `Text`, `TextInput`, `Button`, `TouchableOpacity`, `ScrollView`, `FlatList`, `SectionList`, `Image`, `Alert`, `ToastAndroid`, `StyleSheet`
- `useState` for the form inputs

---

## Notes and limitations

- **Data is not saved.** Trips and expenses are kept in memory, so closing the app resets them to the demo data.
- **Use "Done" to leave the Members screen.** Done refreshes Home's member count. The back arrow is hidden on that screen for this reason.
- **Toasts are Android only.** `ToastAndroid` messages don't appear on iOS.
- **Photos match the country name exactly.** A country typed under **Others** only gets a photo if it is spelled exactly like one in the list, e.g. `Japan`, not `japan`.

---

## Photo credits

The country photos are from [Wikimedia Commons](https://commons.wikimedia.org/) and are used under the licences below. Each photo was resized to 1000 pixels wide.

| Country | Photo | Author | Licence |
|---|---|---|---|
| Japan | [Mount Fuji from Ōwakudani](https://commons.wikimedia.org/wiki/File:View_of_Mount_Fuji_from_%C5%8Cwakudani_20211202.jpg) | Suicasmo | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Thailand | [Wat Arun](https://commons.wikimedia.org/wiki/File:%E0%B9%80%E0%B8%88%E0%B8%94%E0%B8%B5%E0%B8%A2%E0%B9%8C%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%98%E0%B8%B2%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B8%87%E0%B8%9B%E0%B8%A3%E0%B8%B2%E0%B8%87%E0%B8%84%E0%B9%8C%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AD%E0%B8%A3%E0%B8%B8%E0%B8%932.jpg) | Mastertongapollo | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| South Korea | [Gwanghwamun and Gyeongbokgung](https://commons.wikimedia.org/wiki/File:%EA%B4%91%ED%99%94%EB%AC%B8_%EC%9B%94%EB%8C%80.jpg) | 서울관광 아카이브 (Seoul Tourism Archive) | [KOGL Type 1](https://www.kogl.or.kr/info/licenseTypeEn.do) |
| Malaysia | [Petronas Towers](https://commons.wikimedia.org/wiki/File:2016_Kuala_Lumpur,_Petronas_Towers_(27).jpg) | Marcin Konsek | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Indonesia | [Borobudur](https://commons.wikimedia.org/wiki/File:Pradaksina.jpg) | Heri nugroho | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Taiwan | [Taipei 101](https://commons.wikimedia.org/wiki/File:Taipei_Taiwan_Taipei-101-Tower-01.jpg) | CEphoto, Uwe Aranas | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Vietnam | [Ha Long Bay](https://commons.wikimedia.org/wiki/File:View_of_sea_from_Titov_Island,_Ha_Long_Bay,_Vietnam,_20240128_1337_3732.jpg) | Jakub Hałun | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| China | [Great Wall of China](https://commons.wikimedia.org/wiki/File:Great_Wall_of_China_July_2006.JPG) | Velatrix | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Australia | [Sydney Opera House](https://commons.wikimedia.org/wiki/File:Sydney_Opera_House_-_Dec_2008.jpg) | Diliff | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Hong Kong | [Victoria Harbour](https://commons.wikimedia.org/wiki/File:International_Commerce_Centre_on_Victoria_Harbour.jpg) | Wilfredor | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
