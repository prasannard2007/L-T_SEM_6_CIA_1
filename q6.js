// Q6. Use fetch() to retrieve user details and display the user's name.
async function showUserName() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/2");
    const user = await response.json();
    console.log("User name:", user.name);
}

showUserName();
