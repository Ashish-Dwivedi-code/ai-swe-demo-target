/**
 * Real-World Inheritance Example in Java
 * Demonstrates Employee superclass, FullTimeEmployee and Intern subclasses,
 * constructor chaining with super, method overriding, and polymorphism.
 */

import java.util.ArrayList;
import java.util.List;

// Base Superclass representing a general Employee
class Employee {
    private String name;
    private String id;
    private double baseSalary;

    // Constructor for Employee
    public Employee(String name, String id, double baseSalary) {
        this.name = name;
        this.id = id;
        this.baseSalary = baseSalary;
    }

    // Getters and Setters
    public String getName() {
        return name;
    }

    public String getId() {
        return id;
    }

    public double getBaseSalary() {
        return baseSalary;
    }

    public void setBaseSalary(double baseSalary) {
        this.baseSalary = baseSalary;
    }

    // Calculate total compensation (to be overridden or extended)
    public double calculateMonthlyPay() {
        return baseSalary;
    }

    // Display employee details
    public void displayDetails() {
        System.out.println("Employee ID: " + id);
        System.out.println("Name: " + name);
        System.out.println("Base Salary: $" + baseSalary);
    }
}

// Derived Subclass: FullTimeEmployee
class FullTimeEmployee extends Employee {
    private double healthInsuranceDeduction;
    private double annualBonus;

    public FullTimeEmployee(String name, String id, double baseSalary, double healthInsuranceDeduction, double annualBonus) {
        super(name, id, baseSalary); // Constructor chaining using super
        this.healthInsuranceDeduction = healthInsuranceDeduction;
        this.annualBonus = annualBonus;
    }

    // Overriding method to calculate monthly pay with bonus and deductions
    @Override
    public double calculateMonthlyPay() {
        double monthlyBonus = annualBonus / 12.0;
        return super.calculateMonthlyPay() + monthlyBonus - healthInsuranceDeduction;
    }

    @Override
    public void displayDetails() {
        super.displayDetails();
        System.out.println("Type: Full-Time Employee");
        System.out.println("Annual Bonus: $" + annualBonus);
        System.out.println("Health Insurance Deduction: $" + healthInsuranceDeduction);
        System.out.println("Calculated Monthly Pay: $" + String.format("%.2f", calculateMonthlyPay()));
        System.out.println("--------------------------------------------------");
    }
}

// Derived Subclass: Intern
class Intern extends Employee {
    private int hoursWorked;
    private double hourlyRate;

    public Intern(String name, String id, int hoursWorked, double hourlyRate) {
        super(name, id, 0.0); // Interns might not have a standard base salary
        this.hoursWorked = hoursWorked;
        this.hourlyRate = hourlyRate;
    }

    // Overriding method to calculate pay based on hourly work
    @Override
    public double calculateMonthlyPay() {
        return hoursWorked * hourlyRate;
    }

    @Override
    public void displayDetails() {
        super.displayDetails();
        System.out.println("Type: Intern");
        System.out.println("Hours Worked: " + hoursWorked);
        System.out.println("Hourly Rate: $" + hourlyRate);
        System.out.println("Calculated Monthly Pay: $" + String.format("%.2f", calculateMonthlyPay()));
        System.out.println("--------------------------------------------------");
    }
}

// Main application class to demonstrate polymorphism
public class employee_inheritance {
    public static void main(String[] args) {
        System.out.println("=== Company Payroll & Employee Management System ===\n");

        // Create a list of employees demonstrating polymorphism
        List<Employee> workforce = new ArrayList<>();

        workforce.add(new FullTimeEmployee("Alice Smith", "FT-1001", 5000.0, 200.0, 6000.0));
        workforce.add(new FullTimeEmployee("Bob Johnson", "FT-1002", 6500.0, 250.0, 9000.0));
        workforce.add(new Intern("Charlie Brown", "IN-2001", 120, 20.0));
        workforce.add(new Intern("Diana Prince", "IN-2002", 160, 22.5));

        // Iterate through workforce and display details polymorphically
        for (Employee emp : workforce) {
            emp.displayDetails();
        }
    }
}
