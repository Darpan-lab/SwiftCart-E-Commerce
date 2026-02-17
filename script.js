const productsContainer = document.getElementById('products-container');
const trendingContainer = document.getElementById('trending-container');


async function getAllProducts(){
    const res = await fetch('https://fakestoreapi.com/products');
    const data = await res.json(); 
    return data;
}

async function getProductsByCategory(category){
    const res = await fetch(`https://fakestoreapi.com/products/category/${category}`);
    const data = await res.json();
    return data;
}

async function getProductsById(id){
    const res = await fetch(`https://fakestoreapi.com/products/${id}`);
    const data = await res.json();
    return data;
}


function htmlCard(id, title, price, category, image, rate, count, description){
    const card = `
    <div class="rounded-xl border border-gray-100 bg-white p-4 shadow-sm flex flex-col justify-between">
    <div>
  <div class="mb-4 flex items-center justify-center rounded-lg bg-[#eef0f4] py-4">
    <img src="${image}" class="object-contain h-62.5 w-full"/>
  </div>

  <div class="flex items-center justify-between">
    <span class="rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700">
      ${category}
    </span>
    <div class="flex items-center gap-1">
      <span class="text-sm font-semibold text-gray-700">${rate}<span class="text-gray-400 font-normal">(${count})</span></span>
    </div>
  </div>

  <div class="mt-3 space-y-1">
    <h3 class="turncated text-lg font-bold text-gray-800">
      ${title}
    </h3>
    <p class="text-xl font-extrabold text-gray-900">${price}</p>
  </div>
    </div>
  <div class="mt-6 flex gap-3">
    <button id="${id}" class="btn-group flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-300 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50">
      
      Details
    </button>
    
    <button class="flex flex-2 items-center justify-center gap-2 rounded-lg bg-[#4f46e5] px-8 py-2.5 text-sm font-semibold text-white hover:bg-[#4338ca]">
      
      Add
    </button>
  </div>
</div>`
    return card;
}

document.getElementById('btn-all-products').addEventListener('click', () =>{
    productsContainer.innerHTML = "";
    getAllProducts().then(products => {
        products.forEach(product => {
            const card = htmlCard(product.id, product.title, product.price, product.category, product.image, product.rating.rate, product.rating.count, product.description);
            productsContainer.insertAdjacentHTML('beforeend', card);
        });
    })
})


document.addEventListener('click', (event) => {
    const btnId = event.target.closest('.btn-group').id;
    getProductsById(btnId).then(product => {
        document.getElementById('modal-title').innerText = product.title;
        document.getElementById('modal-desciption').innerText = product.description;
        document.getElementById('modal-price').innerText = product.rating.rate;
        document.getElementById('modal-rating').innerText = product.rating.count;
    });
    my_modal.showModal();
})


document.addEventListener('click', (event) => {
    productsContainer.innerText = "";
    const btnCat= event.target.closest('.cat-btn-grp').id;
    getAllProducts().then(products =>{
        const filteredProducts = products.filter(product => product.category === btnCat);
        filteredProducts.forEach(product => {
            const card = htmlCard(product.id, product.title, product.price, product.category, product.image, product.rating.rate, product.rating.count, product.description);
            productsContainer.insertAdjacentHTML('beforeend', card);
        });
    });

})


function findTopRating(){

}

function trending(){
    trendingContainer.innerText = "";
    getAllProducts().then(products =>{
        const topThree = products.sort((x, y) => y.rating.rate - x.rating.rate).slice(0, 3);
        topThree.forEach(product => {
            const card = htmlCard(product.id, product.title, product.price, product.category, product.image, product.rating.rate, product.rating.count, product.description);
            trendingContainer.insertAdjacentHTML('beforeend', card);
        });
    });
}

trending();

