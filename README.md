# Tapri Tab

Friends order at a tea stall and pay at the end. Tapri Tab adds up the bill and says what each person owes.

This is a practice app from CodeTapri. The people and orders in it are made up.

## Run it

You need Node.js 20 or newer. There is nothing to install.

```
npm start
npm test
```

`npm start` opens the tab at http://localhost:3000. It is kept in memory, so it is empty again after a restart.

## Staff

Staff can close the tab. Sign in as `meena` with PIN `2468`, or `raju` with `1357`. Both are made up.

## Where things are

- `src/menu.js`: what the stall sells
- `src/bill.js`: totals, and what each person owes
- `src/receipt.js`: the bill as text
- `src/staff.js`: who works here
- `src/sessions.js`: who is signed in
- `src/settings.js`: numbers that may change
- `src/server.js`: the web page

All money is kept in paise, so ₹15 is `1500`.
