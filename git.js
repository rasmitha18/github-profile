async function gituser() {

    let username = document.getElementById("username").value.trim();

    let error = document.getElementById("error");
    let output = document.getElementById("output");

    if (!username) {
        error.textContent = "Please enter the username";
        output.replaceChildren();
        return;
    }

    try {
        error.textContent = "Loading...";
        output.replaceChildren();

        let response = await fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}`
        );

        if (!response.ok) {
            error.textContent = "User not found";
            return;
        }

        let data = await response.json();

        error.textContent = "";

        let image = document.createElement("img");
        image.src = data.avatar_url;
        image.alt = "GitHub profile picture";
        image.width = 120;

        let details = document.createElement("p");
        details.textContent =
            `Username: ${data.login}
Name: ${data.name || "Not available"}
Bio: ${data.bio || "No bio available"}
Followers: ${data.followers}
Following: ${data.following}
Repositories: ${data.public_repos}`;

        let link = document.createElement("a");
        link.href = data.html_url;
        link.textContent = "Visit GitHub Profile";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        output.append(image, details, link);

    } catch (err) {
        error.textContent = "Something went wrong. Please try again.";
        console.log(err);
    }
}

document.getElementById("search").addEventListener("click", gituser);
