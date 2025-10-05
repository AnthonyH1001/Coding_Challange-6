class Employee {
    constructor(name, department) {
        this.name = name
        this.department = department;
    }
    describe() {
        return `${this.name} works in ${this.department}`;
    }
}

class Manager extends Employee {
    constructor(name, dept, teamSize) {
        super(name, dept);
        this.teamSize = teamSize;
    }
    describe() {
        return `${this.name} manages ${this.teamSize} people in ${this.department}`;
    }
}

const employee1 = new Employee("Alice Johnson", "Engineering");
const employee2 = new Employee("Bob Smith", "Marketing");
const employee3 = new Employee("Charles Davis", "Sales");

const manager1 = new Manager("Alice Johnson", "Engineering", 8);
const manager2 = new Manager("Alice Johnson", "Marketing", 5);

class Company {
    constructor() {
        this.employees = [];
    }
    addEmployee(employee) {
        this.employees.push(employee);
    }
    listEmployees() {
        this.employees.forEach((employee, index) => {
            console.log(`${index + 1}. ${employee.describe()}`);
        })
    }
}

const myCompany = new Company();

myCompany.addEmployee(employee1);
myCompany.addEmployee(employee2);
myCompany.addEmployee(employee3);
myCompany.addEmployee(manager1);
myCompany.addEmployee(manager2);

myCompany.listEmployees();