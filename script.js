const form = document.getElementById("registerForm")

form.addEventListener("submit", async (event) => {
    event.preventDefault()
    console.log("Form submitted")


    const name = document.getElementById("nome").value;
    const email = document.getElementById("email").value;

    try {
        const response = await fetch("http://localhost:3000/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email })
        })
        if (response.ok) {
            const data = await response.json();
            alert("User registered: " + data.message);
        } else {
            alert("Error registering user");
        }

    } catch (error) {
        console.error("Fetch error:", error)
    }
})