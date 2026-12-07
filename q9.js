// Q9. Fetch and display the company name and website.
async function showCompanyInfo() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/4");
    const { company, website } = await response.json();

    console.log("Company:", company.name);
    console.log("Website:", website);
}

showCompanyInfo();
