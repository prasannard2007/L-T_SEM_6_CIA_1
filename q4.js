// Q4. Create a JavaScript object and convert it into a JSON string using JSON.stringify().
const student = {
    name: "Rohan",
    age: 22,
    city: "Chennai"
};

const jsonText = JSON.stringify(student);

console.log(jsonText);
console.log(typeof jsonText);
