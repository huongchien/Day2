interface IPerson {
    firstName: string;
    lastName: string;
    getFullName(): string;
}
let person: IPerson = {
    firstName: "John",
    lastName: "Doe",
    getFullName() {
        return `${this.firstName} ${this.lastName}`;
    }
};
console.log(person.getFullName());