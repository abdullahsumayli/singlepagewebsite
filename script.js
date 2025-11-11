function addRecommendation() {
  const input = document.getElementById("new_recommendation");
  const text = input.value.trim();
  if (!text) return;

  const list = document.getElementById("recommendation_list");
  const card = document.createElement("div");
  card.className = "recommendation";
  card.textContent = text;
  list.appendChild(card);

  input.value = "";
  showPopup(true);
}

function showPopup(show) {
  const popup = document.getElementById("popup");
  if (!popup) return;
  if (show) {
    popup.style.display = "block";
    setTimeout(() => {
      popup.style.display = "none";
    }, 2000);
  } else {
    popup.style.display = "none";
  }
}
