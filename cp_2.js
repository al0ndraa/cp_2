//
function fetchProductsThen(){
    fetch('https://www.course-api.com/javascript-store-products')
     then(response =>{
        if(!response.ok){
            throw new Error (`HTTP error! status: ${response.status}`);
        }
        return response.json();
     })
     .then(data =>{
        data.forEach(product =>{
            console.log(product.name);
        });
     })
     .catch(error =>{
        handleError(error);
     });
}

async function fetchProductsAsync(){
    try{
        const response =await fetch('https://www.course-api.com/javascript-store-products');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
     const products = await response.json();
     displayProducts(products);
    }
    catch(error){
        handleError(error);
    }
}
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
