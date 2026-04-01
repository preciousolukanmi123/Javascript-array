//Array - a collection of items (products/allProducts - )
//Object - a collection of related items that belong to a single entity (product object - name, price, quantity, images, description...)

// const students = localStorage['students'] ? JSON.parse(localStorage['students']) : [];

const products = localStorage['products'] ? JSON.parse(localStorage.getItem('products')) : [];
// const products = [
//     {id: 1, name: 'T-shirt', price: 40000, description: 'The best T-shirt ever'},
//     {id: 2, name: 'Oraimo powerbank', price: 35000, description: 'Temiloluwa the ambassador'},
//     {id: 3, name: 'Samsung S21', price: 35000, description: 'Nothing but the best'},
//     {id: 4, name: 'Phone charger', price: 5000, description: 'Fast-charging charger'},
// ]
// const products = JSON.parse(localStorage.getItem('products'));

console.log(products);

let found = {};

function displayProducts() {
    const productsDiv = document.getElementById('productsDiv');

    productsDiv.innerHTML = '';

    for (let i = 0; i < products.length; i++) {
        productsDiv.innerHTML += `
        <div class='card p-1 col-md-3'>

         <div class='d-flex justify-content-between align-items-center'>
            <p class='fw-=medium fs-5'>${products[i].name}</p>
            <img src="bx--edit.svg" alt='edit' style='cursor: pointer' onclick="editProduct(${i})"/>
            </div>
        
        <span class = 'text-sm text-secondary-subtle d-block'>${products[i].description}</span>
        
        <span class='text-sm fw-medium d-block'>${products[i].price}</span>
        
        <button class='btn btn-dark'>Add to cart</button>

        <button class='btn btn-danger mt-2' onclick="deleteIt(${i})">Delete</button>
        </div>`
        
    }
}

displayProducts();

const addName = () => {} //ES6 method

function addProduct() { //ES5 method
    const name = product_name.value;
    const product_price = price.value;
    const product_description = description.value;

    // console.log(name, product_price, product_description);
    
    //Check if item already exists, using a unique entity
    //Arrow function
    // const students = ['Tolu', 'Kunle', 'Sayo'];

    // students.some((i) => console.log(i))
    
    // const checkName = products.some((prd) => prd.name === name);

    // console.log(checkName);
    // return; 
    
    //Empty arrays - false values. Arrays with values are true
    
    // const id = products[products.length - 1].id;
    // console.log(id);
    const check = true;

    const btn1 = document.getElementById('btn1')
    if (btn1.innerText === 'Add Product') {
        
        const id = products.length > 0 ? products[products.length - 1].id : 0;
        // console.log(id);
    
        const item = {id: id + 1, name: name, price: product_price, description: product_description}
    
        products.push(item);
        // Send products to local Storage
        localStorage.setItem('products', JSON.stringify(products));
    } else {
        //edit product
        found.name = name;
        found.price = product_price;
        found.description = product_description;

        localStorage.setItem('products', JSON.stringify(products));

        btn1.innerText= 'Add product';
        product_name.value = '';
        price.value = '';
        description.value = '';
        console.log(found);
        
    }

    
    // productsDiv.innerHTML = '';
    displayProducts();

    console.log(products)
    // console.log(item);
}

function deleteIt(index) {
    products.splice(index, 1);
    
    localStorage.setItem('products', JSON.stringify(products));
    
    displayProducts();
}

//Search
// const searchProduct = (e) => {
//     //if (e.key === 'Enter') {
//     //console.log("Enter is pressed");
//     //}

//     //Find
//     const searchInput = e.target.value;
//     // const searchResults = products.filter((prd) => prd.name.toLowerCase() === searchInput.toLowerCase());

//     const searchResults = products.filter((prd) => prd.name.toLowerCase().includes(searchInput.toLowerCase()));
//     console.log(searchResults);

//     const resultsHTML = searchResults.map(prd => `<div class='card p-1 col-md-3'>
//         <p class = 'fw-medium fs-5'>${prd.name}</p>
        
//         <span class = 'text-sm text-secondary-subtle d-block'>${products[i].description}</span>
        
//         <span class='text-sm fw-medium d-block'>${products[i].price}</span>
        
//         <button class='btn btn-dark'>Add to cart</button>

//         <button class='btn btn-danger mt-2' onclick="deleteIt(${i})">Delete</button>
//         </div>`)

//     productsDiv.innerHTML = resultsHTML;
// }  


const searchProduct = (e) => {
    const searchInput = e.target.value;
    const productsDiv = document.getElementById('productsDiv');

    const searchResults = products.filter((prd) => 
        prd.name.toLowerCase().includes(searchInput.toLowerCase())
    );

    productsDiv.innerHTML = '';

    searchResults.forEach((prd, index) => {
        productsDiv.innerHTML += `
        <div class='card p-1 col-md-3'>
        <div class='d-flex justify-content-between align-items-center'>
            <p class='fw-=medium fs-5'>${prd.name}</p>
            </div>
            
            <span class='text-sm text-secondary-subtle d-block'>${prd.description}</span>
            <span class='text-sm fw-medium d-block'>${prd.price}</span>
            <button class='btn btn-dark'>Add to cart</button>
            <button class='btn btn-danger mt-2' onclick="deleteIt(${index})">Delete</button>
        </div>`;
    });

}

const editProduct =(i) => {
    found = products.find((prd, index) => index === i);
    console.log(found);
    
    product_name.value = found.name;
    price.value = found.price;
    description.value = found.description;

    document.getElementById('btn1').innerText = 'Edit Product'
}