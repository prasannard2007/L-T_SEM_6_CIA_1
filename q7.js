// Q7. Fetch user details and display the user's phone number.
async function showUserPhone() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/3");
    const user = await response.json();
    console.log(`Phone number of ${user.name}: ${user.phone}`);
}

showUserPhone();
