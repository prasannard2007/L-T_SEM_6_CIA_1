// Q8. Retrieve all users and display each user's name using forEach().
async function listAllUsers() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();

    users.forEach((user, index) => {
        console.log(`${index + 1}. ${user.name}`);
    });
}

listAllUsers();
