import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * Demonstrates robust Object-Oriented Programming encapsulation in Java
 * through a real-world Bank Account domain model.
 * 
 * Features:
 * - Private fields with controlled access (getters/setters with validation)
 * - Immutable transaction history records
 * - Defensive copying for collections
 * - Business logic encapsulation (deposits, withdrawals, transfers, interest calculation)
 * - Comprehensive demonstration in main method
 */
public class BankAccountEncapsulation {

    /**
     * Immutable value object representing a single financial transaction.
     */
    public static final class Transaction {
        private final String transactionId;
        private final String type;
        private final double amount;
        private final double resultingBalance;
        private final LocalDateTime timestamp;

        public Transaction(String transactionId, String type, double amount, double resultingBalance) {
            this.transactionId = transactionId;
            this.type = type;
            this.amount = amount;
            this.resultingBalance = resultingBalance;
            this.timestamp = LocalDateTime.now();
        }

        public String getTransactionId() {
            return transactionId;
        }

        public String getType() {
            return type;
        }

        public double getAmount() {
            return amount;
        }

        public double getResultingBalance() {
            return resultingBalance;
        }

        public LocalDateTime getTimestamp() {
            return timestamp;
        }

        @Override
        public String toString() {
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
            return String.format("[%s] %s: $%.2f | Balance: $%.2f (ID: %s)", 
                    timestamp.format(formatter), type, amount, resultingBalance, transactionId);
        }
    }

    /**
     * Represents account holder details with validation.
     */
    public static class AccountHolder {
        private String firstName;
        private String lastName;
        private String email;

        public AccountHolder(String firstName, String lastName, String email) {
            setFirstName(firstName);
            setLastName(lastName);
            setEmail(email);
        }

        public String getFirstName() {
            return firstName;
        }

        public void setFirstName(String firstName) {
            if (firstName == null || firstName.trim().isEmpty()) {
                throw new IllegalArgumentException("First name cannot be null or empty.");
            }
            this.firstName = firstName.trim();
        }

        public String getLastName() {
            return lastName;
        }

        public void setLastName(String lastName) {
            if (lastName == null || lastName.trim().isEmpty()) {
                throw new IllegalArgumentException("Last name cannot be null or empty.");
            }
            this.lastName = lastName.trim();
        }

        public String getEmail() {
            return email;
        }

        public void setEmail(String email) {
            if (email == null || !email.contains("@") || !email.contains(".")) {
                throw new IllegalArgumentException("Invalid email address format.");
            }
            this.email = email.trim();
        }

        public String getFullName() {
            return firstName + " " + lastName;
        }

        @Override
        public String toString() {
            return getFullName() + " <" + email + ">";
        }
    }

    /**
     * Main BankAccount class demonstrating strict encapsulation.
     */
    public static class BankAccount {
        private final String accountNumber;
        private AccountHolder accountHolder;
        private double balance;
        private boolean active;
        private double overdraftLimit;
        private final List<Transaction> transactionHistory;
        private int transactionCounter = 0;

        public BankAccount(String accountNumber, AccountHolder accountHolder, double initialDeposit, double overdraftLimit) {
            if (accountNumber == null || accountNumber.trim().isEmpty()) {
                throw new IllegalArgumentException("Account number cannot be null or empty.");
            }
            if (accountHolder == null) {
                throw new IllegalArgumentException("Account holder cannot be null.");
            }
            if (initialDeposit < 0) {
                throw new IllegalArgumentException("Initial deposit cannot be negative.");
            }
            if (overdraftLimit < 0) {
                throw new IllegalArgumentException("Overdraft limit cannot be negative.");
            }

            this.accountNumber = accountNumber;
            this.accountHolder = accountHolder;
            this.balance = initialDeposit;
            this.overdraftLimit = overdraftLimit;
            this.active = true;
            this.transactionHistory = new ArrayList<>();

            if (initialDeposit > 0) {
                recordTransaction("INITIAL_DEPOSIT", initialDeposit);
            }
        }

        // Getter for accountNumber (immutable, no setter)
        public String getAccountNumber() {
            return accountNumber;
        }

        // Encapsulated getter/setter for accountHolder
        public AccountHolder getAccountHolder() {
            // Return a shallow copy or allow controlled access
            return accountHolder;
        }

        public void setAccountHolder(AccountHolder accountHolder) {
            if (accountHolder == null) {
                throw new IllegalArgumentException("Account holder cannot be null.");
            }
            this.accountHolder = accountHolder;
        }

        // Read-only getter for balance (internal modification only via methods)
        public double getBalance() {
            return balance;
        }

        public boolean isActive() {
            return active;
        }

        public void setActive(boolean active) {
            this.active = active;
        }

        public double getOverdraftLimit() {
            return overdraftLimit;
        }

        public void setOverdraftLimit(double overdraftLimit) {
            if (overdraftLimit < 0) {
                throw new IllegalArgumentException("Overdraft limit cannot be negative.");
            }
            this.overdraftLimit = overdraftLimit;
        }

        /**
         * Provides defensive copying of transaction history to prevent external mutation.
         */
        public List<Transaction> getTransactionHistory() {
            return Collections.unmodifiableList(new ArrayList<>(transactionHistory));
        }

        /**
         * Deposits funds into the account with business rules validation.
         */
        public synchronized void deposit(double amount) {
            validateActiveAccount();
            if (amount <= 0) {
                throw new IllegalArgumentException("Deposit amount must be greater than zero.");
            }

            balance += amount;
            recordTransaction("DEPOSIT", amount);
            System.out.printf("SUCCESS: Deposited $%.2f into account %s. New Balance: $%.2f%n", 
                    amount, accountNumber, balance);
        }

        /**
         * Withdraws funds considering balance and overdraft limits.
         */
        public synchronized void withdraw(double amount) {
            validateActiveAccount();
            if (amount <= 0) {
                throw new IllegalArgumentException("Withdrawal amount must be greater than zero.");
            }

            double availableFunds = balance + overdraftLimit;
            if (amount > availableFunds) {
                throw new IllegalStateException(String.format(
                        "Withdrawal denied. Insufficient funds ($%.2f available including $%.2f overdraft).", 
                        balance, overdraftLimit));
            }

            balance -= amount;
            recordTransaction("WITHDRAWAL", amount);
            System.out.printf("SUCCESS: Withdrew $%.2f from account %s. New Balance: $%.2f%n", 
                    amount, accountNumber, balance);
        }

        /**
         * Transfers funds to another target bank account safely.
         */
        public synchronized void transferTo(BankAccount targetAccount, double amount) {
            validateActiveAccount();
            if (targetAccount == null) {
                throw new IllegalArgumentException("Target account cannot be null.");
            }
            if (!targetAccount.isActive()) {
                throw new IllegalStateException("Target account is inactive.");
            }
            if (this.accountNumber.equals(targetAccount.getAccountNumber())) {
                throw new IllegalArgumentException("Cannot transfer funds to the same account.");
            }

            // Withdraw from source
            this.withdraw(amount);
            // Deposit into target
            targetAccount.deposit(amount);
            
            recordTransaction("TRANSFER_OUT", amount);
            System.out.printf("SUCCESS: Transferred $%.2f from %s to %s.%n", 
                    amount, this.accountNumber, targetAccount.getAccountNumber());
        }

        /**
         * Helper method to record transactions internally.
         */
        private void recordTransaction(String type, double amount) {
            transactionCounter++;
            String txId = "TXN-" + accountNumber + "-" + String.format("%04d", transactionCounter);
            transactionHistory.add(new Transaction(txId, type, amount, balance));
        }

        /**
         * Validates whether the account is active before performing operations.
         */
        private void validateActiveAccount() {
            if (!active) {
                throw new IllegalStateException("Account " + accountNumber + " is inactive or frozen.");
            }
        }

        @Override
        public String toString() {
            return String.format("BankAccount[No: %s, Holder: %s, Balance: $%.2f, Status: %s, Overdraft: $%.2f]",
                    accountNumber, accountHolder.getFullName(), balance, (active ? "Active" : "Inactive"), overdraftLimit);
        }
    }

    /**
     * Main method demonstrating the encapsulation and robust behavior of the classes.
     */
    public static void main(String[] args) {
        System.out.println("=== STARTING BANK ACCOUNT ENCAPSULATION DEMO ===\n");

        try {
            // 1. Create Account Holders using validated setters
            AccountHolder holder1 = new AccountHolder("Alice", "Smith", "alice.smith@example.com");
            AccountHolder holder2 = new AccountHolder("Bob", "Johnson", "bob.johnson@example.com");

            System.out.println("Created Account Holders:");
            System.out.println(" - " + holder1);
            System.out.println(" - " + holder2);
            System.out.println();

            // 2. Initialize Bank Accounts with encapsulation rules
            BankAccount account1 = new BankAccount("ACC-1001", holder1, 500.00, 100.00);
            BankAccount account2 = new BankAccount("ACC-1002", holder2, 300.00, 50.00);

            System.out.println("Initial Account States:");
            System.out.println(account1);
            System.out.println(account2);
            System.out.println();

            // 3. Perform Valid Transactions
            System.out.println("--- Performing Transactions ---");
            account1.deposit(250.50);
            account1.withdraw(100.00);
            account1.transferTo(account2, 150.00);
            System.out.println();

            // 4. Test Overdraft Protection
            System.out.println("--- Testing Overdraft Limits ---");
            try {
                // account2 has balance + 50 overdraft. Let's try withdrawing beyond limit.
                System.out.println("Attempting excessive withdrawal on account 2...");
                account2.withdraw(1000.00);
            } catch (IllegalStateException e) {
                System.out.println("Caught expected exception: " + e.getMessage());
            }
            System.out.println();

            // 5. Test Invalid Data Validation
            System.out.println("--- Testing Input Validation ---");
            try {
                System.out.println("Attempting to set invalid email...");
                holder1.setEmail("invalid-email-format");
            } catch (IllegalArgumentException e) {
                System.out.println("Caught expected exception: " + e.getMessage());
            }

            try {
                System.out.println("Attempting negative deposit...");
                account1.deposit(-50.00);
            } catch (IllegalArgumentException e) {
                System.out.println("Caught expected exception: " + e.getMessage());
            }
            System.out.println();

            // 6. Inspect Immutable Transaction History
            System.out.println("--- Transaction History for Account 1 ---");
            for (Transaction tx : account1.getTransactionHistory()) {
                System.out.println(tx);
            }
            System.out.println();

            // Verify encapsulation of transaction list (unmodifiable list check)
            try {
                System.out.println("Attempting to tamper with transaction history externally...");
                account1.getTransactionHistory().add(new Transaction("HACK", "STEAL", 9999.0, 9999.0));
            } catch (UnsupportedOperationException e) {
                System.out.println("Successfully prevented external mutation: " + e.getMessage());
            }
            System.out.println();

            System.out.println("Final Account States:");
            System.out.println(account1);
            System.out.println(account2);

        } catch (Exception e) {
            System.err.println("Unexpected error during execution: " + e.getMessage());
            e.printStackTrace();
        }

        System.out.println("\n=== BANK ACCOUNT ENCAPSULATION DEMO COMPLETED ===");
    }
}
