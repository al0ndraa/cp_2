
function displayProducts(products)  {
    container.innerHTML = "";
    products.slice(0, 5).forEach( (p) => {
        const {name, price} = p.fields;
        const imageURL = getImageUrl(p.fields);
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
        <img class="product-image" src="${imageURL}" alt="${escapeHtml(name)}">
        <div class=product-name">${escapeHtml(name)}</div>
        <div class="product-price">$${(price/100).toFixes(2)}</div>
        `;
        container.appendChild(card);
});
statusEl.textContent = "Showing first 5 products."
};
