fetch("events.json")
  .then((response) => response.json())
  .then((events) => {
    const list = document.querySelector("#starred");
    events.forEach((event) => {
      const item = document.createElement("li");
      item.textContent = `${event.name} — starred ${event.starred}`;
      list.appendChild(item);
    });
  });

  // Mismatched file name?
  // Implied by GitHub Docs (Home / Get started // Start your journey / Review changes)
  // Another comment
  // Yet another comment