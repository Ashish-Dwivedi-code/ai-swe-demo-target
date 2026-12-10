// Base class (superclass)
class Animal {
    String name;

    public void eat() {
        System.out.println(name + " is eating.");
    }
}

// Derived class (subclass)
class Dog extends Animal {
    public void bark() {
        System.out.println(name + " is barking: Woof! Woof!");
    }
}

// Main class to demonstrate inheritance
public class inheritance {
    public static void main(String[] args) {
        Dog myDog = new Dog();
        myDog.name = "Buddy";
        
        // Calling method from the base class (Animal)
        myDog.eat();
        
        // Calling method from the derived class (Dog)
        myDog.bark();
    }
}
