// Base class (Superclass)
class Vehicle {
    protected String brand;
    protected int speed;

    // Constructor for Vehicle
    public Vehicle(String brand, int speed) {
        this.brand = brand;
        this.speed = speed;
    }

    public void startEngine() {
        System.out.println(brand + " vehicle engine is starting...");
    }

    public void displayInfo() {
        System.out.println("Brand: " + brand + ", Speed: " + speed + " km/h");
    }
}

// Intermediate subclass
class Car extends Vehicle {
    protected int doors;

    // Constructor using super
    public Car(String brand, int speed, int doors) {
        super(brand, speed);
        this.doors = doors;
    }

    // Method overriding
    @Override
    public void startEngine() {
        super.startEngine();
        System.out.println(brand + " car is ready to hit the road with " + doors + " doors.");
    }

    public void honk() {
        System.out.println(brand + " car is honking: Beep! Beep!");
    }
}

// Further derived subclass (Multilevel Inheritance)
class ElectricCar extends Car {
    private int batteryCapacity;

    // Constructor using super
    public ElectricCar(String brand, int speed, int doors, int batteryCapacity) {
        super(brand, speed, doors);
        this.batteryCapacity = batteryCapacity;
    }

    // Method overriding demonstrating super keyword and specialized behavior
    @Override
    public void startEngine() {
        System.out.println(brand + " Electric Vehicle powers on silently. Battery: " + batteryCapacity + " kWh.");
    }

    public void charge() {
        System.out.println(brand + " electric car is charging its " + batteryCapacity + " kWh battery.");
    }
}

// Main class to demonstrate inheritance, method overriding, and super keyword
public class inheritance {
    public static void main(String[] args) {
        System.out.println("--- Standard Vehicle / Car Example ---");
        Car standardCar = new Car("Toyota", 180, 4);
        standardCar.displayInfo();
        standardCar.startEngine();
        standardCar.honk();

        System.out.println("\n--- Electric Car Example (Multilevel & Overriding) ---");
        ElectricCar myTesla = new ElectricCar("Tesla", 250, 4, 100);
        myTesla.displayInfo();
        myTesla.startEngine();
        myTesla.charge();
    }
}
