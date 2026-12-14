const searchInput = document.getElementById("search");
const cards = [...document.querySelectorAll(".story-card")];
const empty = document.getElementById("empty");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLocaleLowerCase("ru");
  let visible = 0;
  cards.forEach(card => {
    const matches = card.dataset.search.toLocaleLowerCase("ru").includes(query);
    card.hidden = !matches;
    if (matches) visible++;
  });
  empty.hidden = visible !== 0;
});
