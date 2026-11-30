
function searchPlaces() {
  const search = document
    .getElementById("search")
    .value.toLowerCase();

  const cards = document.querySelectorAll(".card");
  let found = 0;

  cards.forEach(card => {
    const name = card.innerText.toLowerCase();

    if (name.includes(search)) {
      card.style.display = "block";
      found++;
    } else {
      card.style.display = "none";
    }
  });

  document.getElementById("noResults").hidden = found !== 0;
}

document.getElementById("contactForm")
  .addEventListener("submit", async function(event) {
    event.preventDefault();

    const formData = new FormData(this);

    const enquiry = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message")
    };

    try {
      const response = await fetch(
        "https://wanderlust-travel-website-t12x.onrender.com/api/enquiries",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(enquiry)
        }
      );

      const result = await response.json();

      document.getElementById("message").textContent =
        result.message;

      if (response.ok) {
        this.reset();
      }
    } catch (error) {
      document.getElementById("message").textContent =
        "Sorry, something went wrong. Please try again.";
    }
  });



