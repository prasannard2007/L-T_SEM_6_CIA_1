// Q10. Handle errors using the Fetch API and display an error message in the console.
async function getUser(id) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }

        const user = await response.json();
        console.log("User fetched:", user.name);
    } catch (error) {
        console.log("Error:", error.message);
    }
}

async function main() {
    await getUser(1);     // valid user   -> data is displayed
    await getUser(999);   // invalid user -> error message is displayed
}

main();
