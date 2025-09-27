globalThis.addEventListener("DOMContentLoaded", () => {
  filterMashroom();
});

function filterMashroom() {
  const card = document.querySelectorAll(".mashroom-guide .card");
  const seasonalFilter = document.querySelector("#season");
  const edibleFilter = document.querySelector("#edible");

  const currentFilters = {
    season: "all",
    edible: "all",
  };

  card.forEach((card, i) => {
    card.style.viewTransitionName = `card-mashroom-${i}`;
  });

  seasonalFilter.addEventListener("change", (e) => {
    currentFilters[e.target.name] = e.target.value;

    if (!document.startViewTransition) {
      updateFilter(e, card, currentFilters);
      return;
    }

    document.startViewTransition(() => updateFilter(e, card, currentFilters));
  });

  edibleFilter.addEventListener("change", (e) => {
    currentFilters[e.target.name] = e.target.value;

    // this is called same document transition
    if (!document.startViewTransition) {
      updateFilter(e, card, currentFilters);
      return;
    }

    // For transition to the filter
    document.startViewTransition(() => updateFilter(e, card, currentFilters));
  });
}

function updateFilter(e, card, currentFilters) {
  card.forEach((card) => {
    const season = card
      .querySelector("[data-season]")
      .getAttribute("data-season");
    const edible = card
      .querySelector("[data-edible]")
      .getAttribute("data-edible");

    if (
      (currentFilters.season === "all" || currentFilters.season === season) &&
      (currentFilters.edible === "all" || currentFilters.edible === edible)
    ) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}
