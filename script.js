document.getElementById("generateBtn").addEventListener("click", fetchSingleUser);
document.getElementById("generateMultiBtn").addEventListener("click", fetchMultipleUsers);

async function fetchSingleUser() {
    const response = await fetch("https://randomuser.me/api/");
    const data = await response.json();
    displayUser(data.results[0]);
}

function displayUser(user) {
    document.getElementById("userBox").innerHTML = `
        <img src="${user.picture.large}" alt="User">
        <h3>${user.name.first} ${user.name.last}</h3>
        <p>Email: ${user.email}</p>
        <p>Country: ${user.location.country}</p>
    `;
}

async function fetchMultipleUsers() {
    const count = document.getElementById("count").value;

    if (count < 1) {
        alert("Enter a valid number!");
        return;
    }

    const response = await fetch(`https://randomuser.me/api/?results=${count}`);
    const data = await response.json();

    let output = "";

    data.results.forEach(user => {
        output += `
            <div class="card">
                <img src="${user.picture.medium}">
                <h4>${user.name.first} ${user.name.last}</h4>
                <p>${user.email}</p>
            </div>
        `;
    });

    document.getElementById("multipleUsers").innerHTML = output;
}
