let students = [
    { id: 1, name: "Anuj", age: 20, },
    { id: 2, name: "Rahul", age: 21, },
    { id: 3, name: "Aman", age: 22, },
    { id: 1, name: "Anuj", age: 20, },
    { id: 3, name: "Aman", age: 22, },
    { id: 4, name: "Priya", age: 18, },
];

let allStudent = students.filter((User, index, self) =>
      index === self.findIndex(u => u.id === User.id));
console.log(allStudent);