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
//?needed to research how to do (not sure if this is correct)
function displayProducts(products) {
  const container = document.getElementById('product-container');
     container.innerHTML = '';
  const productsToShow = products.slice(0, 10);
  productsToShow.forEach(product => {
    const card = document.createElement('div');
        card.className = 'product-card';
    const img = document.createElement('img');
    img.src = product.image;
    img.alt = product.name;
    const name = document.createElement('h2');
    name.textContent = product.name;
    const price = document.createElement('p');
    price.textContent = `$${product.price}`;
        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(price);
    container.appendChild(card);
  });
}
fetchProductsThen();
fetchProductsAsync();