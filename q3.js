// Q3. Convert a JSON string into a JavaScript object using JSON.parse().
const jsonString = '{"name":"Divya","age":23,"course":"B.Tech"}';

const studentObj = JSON.parse(jsonString);

console.log(studentObj.name);
console.log(typeof studentObj);
