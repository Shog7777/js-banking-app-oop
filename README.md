# JavaScript Banking Application

This project is a simple banking system built using JavaScript to practice Object-Oriented Programming (OOP). The application is based on four classes: Bank, Branch, Customer, and Transaction.

## Features

- Add new bank branches.
- Add customers to a branch.
- Prevent duplicate branches and customers.
- Add deposit and withdrawal transactions.
- Calculate customer balance.
- List customers with or without transactions.
- Search for branches by name.
- Search for customers by name or ID.
- Basic input validation.

## Classes

### Bank
- Add branches.
- Add customers.
- Add customer transactions.
- Find branches by name.
- Check if a branch belongs to the bank.
- Display customers.

### Branch
- Store branch information.
- Store customers.
- Add customers.
- Add customer transactions.
- Search customers.

### Customer
- Store customer name and ID.
- Store transaction history.
- Calculate balance.
- Add new transactions.

### Transaction
- Store transaction amount.
- Store transaction date.

## Validation

The project includes some simple validation such as:

- Prevent adding duplicate branches.
- Prevent adding duplicate customers in the same branch.
- Prevent invalid transaction amounts.
- Prevent withdrawals that would make the balance negative.
- Check that a branch belongs to the bank before adding customers or transactions.

## Bonus

- Search customers by name or ID.
- Added extra test cases to check different situations.

## How to Run

1. Open the project folder.
2. Open the `bank.js` file.
3. Run the file using Node.js.

```bash
node bank.js
```

## What I Learned

While building this project I practiced:

- JavaScript classes
- Constructors
- Objects and arrays
- OOP concepts
- Validation
- Working with methods
- Searching and looping through data
