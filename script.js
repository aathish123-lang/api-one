const btn = document.getElementById("butn");
const dog = document.getElementById("dog");

async function dogDetails() {
    try {
        dog.innerHTML = "LOADING !..."
         dog.style.textAlign = "center"
        dog.style.display = "flex";
        dog.style.flexDirection = "column"
        dog.style.justifyContent = "center"
        dog.style.textAlign = "center"
        const res = await fetch("https://dog.ceo/api/breeds/image/random");
        const result = await res.json();
        dog.innerHTML = "";
        const card = document.createElement("img");
        card.src = result.message;
        card.classList.add("dog-img");

        dog.innerHTML = "";
        dog.appendChild(card);

    } catch (error) {
        console.log(error);
        dog.textContent = "Unable to load dog image!";
        dog.style.textAlign = "center"
        dog.style.display = "flex";
        dog.style.flexDirection = "column"
        dog.style.justifyContent = "center"
        dog.style.textAlign = "center"
    }
}

dogDetails();

btn.addEventListener("click", () => {
    dogDetails();
});