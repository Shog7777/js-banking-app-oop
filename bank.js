// Banking Application - OOP Practice
// Classes: Bank, Branch, Customer, Transaction

// Transaction
// Store transaction data
class Transaction {
  constructor(amount, date) {
    this.amount = amount;
    this.date = date ? date : new Date(); // if no date given just use now
  }
}

// Customer
class Customer {
  constructor(name, id) {
    if (typeof name !== "string" || name.trim() === "" || id === undefined || id === null) {
      throw new Error("Invalid customer");
    }
    this.name = name;
    this.id = id;
    this.transactions = []; 
  }

  getName() {
    return this.name;
  }

  getId() {
    return this.id;
  }

  getTransactions() {
    return this.transactions;
  }

  // Calculate balance
  getBalance() {
    let total = 0;
    for (let i = 0; i < this.transactions.length; i++) {
      total += this.transactions[i].amount;
    }
    if (total < 0) {
      return 0;
    }
    return total;
  }

  // Add transaction
  addTransactions(amount) {
    // Check amount
    if (typeof amount !== "number" || isNaN(amount)) {
      console.log("cant add transaction, amount is not a valid number:", amount);
      return false;
    }

    if (amount === 0) {
      console.log("cant add transaction of 0");
      return false;
    }

    // Prevent negative balance
    if (amount < 0 && this.getBalance() + amount < 0) {
      console.log("cant withdraw " + amount + ", not enough balance (balance is " + this.getBalance() + ")");
      return false;
    }

    const newTransaction = new Transaction(amount, new Date());
    this.transactions.push(newTransaction);
    return true;
  }
}

// Branch
class Branch {
  constructor(name) {
    if (typeof name !== "string" || name.trim() === "") {
      throw new Error("Invalid branch");
    }
    this.name = name;
    this.customers = [];
  }

  getName() {
    return this.name;
  }

  getCustomers() {
    return this.customers;
  }

  addCustomer(customer) {
    // Check duplicate customer
    for (let i = 0; i < this.customers.length; i++) {
      if (this.customers[i].getId() === customer.getId()) {
        console.log("customer with id " + customer.getId() + " already in " + this.name);
        return false;
      }
    }
    this.customers.push(customer);
    return true;
  }

  addCustomerTransaction(customerId, amount) {
    // Find customer
    let foundCustomer = null;
    for (let i = 0; i < this.customers.length; i++) {
      if (this.customers[i].getId() === customerId) {
        foundCustomer = this.customers[i];
        break;
      }
    }

    if (!foundCustomer) {
      console.log("no customer with id " + customerId + " found in branch " + this.name);
      return false;
    }

    return foundCustomer.addTransactions(amount);
  }

  // Search customers
  searchCustomers(keyword) {
    if (!keyword) return [];
    keyword = keyword.toString().toLowerCase();

    const results = [];
    for (let i = 0; i < this.customers.length; i++) {
      const c = this.customers[i];
      const nameMatch = c.getName().toLowerCase().includes(keyword);
      const idMatch = c.getId().toString().toLowerCase().includes(keyword);
      if (nameMatch || idMatch) {
        results.push(c);
      }
    }
    return results;
  }
}

// Bank
class Bank {
  constructor(name) {
    if (typeof name !== "string" || name.trim() === "") {
      throw new Error("Invalid bank");
    }
    this.name = name;
    this.branches = [];
  }

  addBranch(branch) {
    // dont add the same branch twice
    if (this.branches.includes(branch)) {
      console.log("branch already added to the bank");
      return false;
    }
    this.branches.push(branch);
    return true;
  }

  checkBranch(branch) {
    // Check branch
    return this.branches.includes(branch);
  }

  findBranchByName(branchName) {
    if (!branchName) return null;
    const search = branchName.toLowerCase();

    const matches = [];
    for (let i = 0; i < this.branches.length; i++) {
      if (this.branches[i].getName().toLowerCase().includes(search)) {
        matches.push(this.branches[i]);
      }
    }

    if (matches.length === 0) {
      return null;
    }
    return matches;
  }

  addCustomer(branch, customer) {
    // Verify branch
    if (!this.checkBranch(branch)) {
      console.log("this branch does not belong to " + this.name);
      return false;
    }
    return branch.addCustomer(customer);
  }

  addCustomerTransaction(branch, customerId, amount) {
    // Verify branch
    if (!this.checkBranch(branch)) {
      console.log("this branch does not belong to " + this.name);
      return false;
    }
    return branch.addCustomerTransaction(customerId, amount);
  }

  listCustomers(branch, includeTransactions) {
    if (!this.checkBranch(branch)) {
      console.log("this branch does not belong to " + this.name);
      return;
    }

    console.log("customers in " + branch.getName() + ":");
    const customers = branch.getCustomers();
    for (let i = 0; i < customers.length; i++) {
      const c = customers[i];
      console.log("- " + c.getName() + " (id: " + c.getId() + ") balance: " + c.getBalance());

      if (includeTransactions) {
        const txs = c.getTransactions();
        if (txs.length === 0) {
          console.log("   no transactions yet");
        } else {
          for (let j = 0; j < txs.length; j++) {
            console.log("   transaction " + (j + 1) + ": " + txs[j].amount + " on " + txs[j].date);
          }
        }
      }
    }
  }

  // Search in all branches
  searchCustomers(keyword) {
    let results = [];
    for (let i = 0; i < this.branches.length; i++) {
      const branch = this.branches[i];
      const matches = branch.searchCustomers(keyword);
      for (let j = 0; j < matches.length; j++) {
        results.push({ branchName: branch.getName(), customer: matches[j] });
      }
    }
    return results;
  }
}

// Assignment tests

const arizonaBank = new Bank("Arizona");

const westBranch = new Branch("West Branch");
const sunBranch = new Branch("Sun Branch");

const customer1 = new Customer("John", 1);
const customer2 = new Customer("Anna", 2);
const customer3 = new Customer("John", 3);

arizonaBank.addBranch(westBranch);
arizonaBank.addBranch(sunBranch);
arizonaBank.addBranch(westBranch); // should fail, already added

arizonaBank.findBranchByName("bank"); // no match -> null
arizonaBank.findBranchByName("sun"); // should find Sun Branch

arizonaBank.addCustomer(westBranch, customer1);
arizonaBank.addCustomer(westBranch, customer3);
arizonaBank.addCustomer(sunBranch, customer1);
arizonaBank.addCustomer(sunBranch, customer2);

// Assignment uses getId without ()
arizonaBank.addCustomerTransaction(westBranch, customer1.getId, 3000);
arizonaBank.addCustomerTransaction(westBranch, customer1.getId, 2000);
arizonaBank.addCustomerTransaction(westBranch, customer2.getId, 3000);

customer1.addTransactions(-1000); // should fail too, balance is 0 so cant withdraw

console.log(customer1.getBalance()); // 0

arizonaBank.listCustomers(westBranch, true);
arizonaBank.listCustomers(sunBranch, true);

// Extra tests

console.log("\n--- my extra tests ---");

// Correct getId() call
console.log("deposit 3000:", arizonaBank.addCustomerTransaction(westBranch, customer1.getId(), 3000));
console.log("balance now:", customer1.getBalance()); // 3000

console.log("withdraw 500:", arizonaBank.addCustomerTransaction(westBranch, customer1.getId(), -500));
console.log("balance now:", customer1.getBalance()); // 2500

console.log("withdraw way too much:", arizonaBank.addCustomerTransaction(westBranch, customer1.getId(), -999999));
console.log("balance still:", customer1.getBalance()); // should still be 2500, withdraw got rejected

// Invalid amount
console.log("adding text as amount:", customer2.addTransactions("a lot of money"));
console.log("adding NaN:", customer2.addTransactions(NaN));

// Duplicate customer
const fakeJohn = new Customer("Fake John", 1); // same id as customer1
console.log("adding duplicate id:", arizonaBank.addCustomer(westBranch, fakeJohn));

// Branch not in bank
const randomBranch = new Branch("Random Branch");
console.log("using a branch not in the bank:", arizonaBank.addCustomer(randomBranch, customer2));
console.log("checkBranch on random branch:", arizonaBank.checkBranch(randomBranch));

// Bonus

console.log("\n--- bonus search ---");

// search across the whole bank for anyone named "john"
const johnResults = arizonaBank.searchCustomers("john");
console.log("search for john across bank:");
for (let i = 0; i < johnResults.length; i++) {
  console.log("  " + johnResults[i].customer.getName() + " id:" + johnResults[i].customer.getId() + " in " + johnResults[i].branchName);
}

// search inside one branch by id
const idResults = westBranch.searchCustomers("3");
console.log("search for id containing 3 in west branch:");
for (let i = 0; i < idResults.length; i++) {
  console.log("  " + idResults[i].getName() + " id:" + idResults[i].getId());
}