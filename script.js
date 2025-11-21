// txt variables
const txtTitle = document.getElementById("title");
const txtPrice = document.getElementById("price");
const txtTaxes = document.getElementById("taxes");
const txtAds = document.getElementById("ads");
const txtDiscount = document.getElementById("discount");
const txtTotal = document.getElementById("total");
const txtCount = document.getElementById("count");
const txtCategory = document.getElementById("category");
const txtSearch = document.getElementById("search");

// btn variables
const btnCreate = document.getElementById("create");
const btnSearchTitle = document.getElementById("searcTitle");
const btnSearchCategory = document.getElementById("searcCategory");

// tags variables
const tbody = document.getElementById("productsBody");

// LocalStorage
let currentID = 0;
let products = [];

// Update variables
let updateMode = false;
let updateIndex = null;

// delete all button
const btnClear = document.createElement("button");
btnClear.textContent = "Delete All";
btnClear.id = "btnClear";
btnClear.style.display = "none";
btnClear.style.margin = "10px";

const searchBlock = document.getElementsByClassName("searchBlock")[0];
searchBlock.insertAdjacentElement("afterend", btnClear);

// حساب المجموع
function countTotal() {
    const price = Number(txtPrice.value) || 0;
    const taxes = Number(txtTaxes.value) || 0;
    const ads = Number(txtAds.value) || 0;
    const discount = Number(txtDiscount.value) || 0;

    if (txtPrice.value !== "" || txtTaxes.value !== "" || txtAds.value !== "") {
        txtTotal.textContent = price + taxes + ads - discount;
    } else {
        txtTotal.textContent = "";
    }
}

// Assign ID
function assigneID() {
    currentID++;
    localStorage.setItem("currentID", currentID);
    return currentID;
}

// Create / Update Product
function createProduct() {

    // UPDATE MODE
    if (updateMode === true) {
        products[updateIndex].title = txtTitle.value;
        products[updateIndex].price = Number(txtPrice.value);
        products[updateIndex].taxes = Number(txtTaxes.value);
        products[updateIndex].ads = Number(txtAds.value);
        products[updateIndex].discount = Number(txtDiscount.value);
        products[updateIndex].total =
            Number(txtPrice.value) +
            Number(txtTaxes.value) +
            Number(txtAds.value) -
            Number(txtDiscount.value);
        products[updateIndex].category = txtCategory.value;

        localStorage.setItem("products", JSON.stringify(products));
        displayProducts(products);

        updateMode = false;
        updateIndex = null;
        btnCreate.textContent = "Create";

        clearFields();
        return;
    }

    // CREATE MODE
    if (txtTitle.value !== "" && txtPrice.value !== "") {

        let count = txtCount.value ? Number(txtCount.value) : 1;

        for (let i = 0; i < count; i++) {
            const product = {
                id: assigneID(),
                title: txtTitle.value,
                price: Number(txtPrice.value),
                taxes: Number(txtTaxes.value),
                ads: Number(txtAds.value),
                discount: Number(txtDiscount.value),
                total:
                    Number(txtPrice.value) +
                    Number(txtTaxes.value) +
                    Number(txtAds.value) -
                    Number(txtDiscount.value),
                category: txtCategory.value
            };
            products.push(product);
        }

        localStorage.setItem("products", JSON.stringify(products));
        displayProducts(products);
        clearFields();

    } else {
        alert("Add price and title");
    }
}

// Display Products
function displayProducts(list) {
    tbody.innerHTML = "";

    btnClear.style.display = list.length > 0 ? "block" : "none";

    list.forEach((product, index) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${product.id}</td>
            <td>${product.title}</td>
            <td>${product.price}</td>
            <td>${product.taxes}</td>
            <td>${product.ads}</td>
            <td>${product.discount}</td>
            <td>${product.total}</td>
            <td>${product.category}</td>
            <td><button class="btnUpdate" data-index="${index}">Update</button></td>
            <td><button class="btnDelete" data-index="${index}">Delete</button></td>
        `;
        tbody.appendChild(tr);
    });
}

// Event Delegation (Update + Delete)
tbody.addEventListener("click", function (e) {

    // DELETE
    if (e.target.classList.contains("btnDelete")) {
        const index = e.target.dataset.index;
        products.splice(index, 1);
        localStorage.setItem("products", JSON.stringify(products));
        displayProducts(products);
    }

    // UPDATE
    if (e.target.classList.contains("btnUpdate")) {
        updateIndex = e.target.dataset.index;
        let p = products[updateIndex];

        txtTitle.value = p.title;
        txtPrice.value = p.price;
        txtTaxes.value = p.taxes;
        txtAds.value = p.ads;
        txtDiscount.value = p.discount;
        txtCategory.value = p.category;

        countTotal(); // إعادة حساب total

        updateMode = true;
        btnCreate.textContent = "Update Product";
    }

});

// Load from LocalStorage
function loadData() {
    if (localStorage.hasOwnProperty("currentID")) {
        currentID = Number(localStorage.getItem("currentID"));
    }
    if (localStorage.hasOwnProperty("products")) {
        products = JSON.parse(localStorage.getItem("products"));
    }
    displayProducts(products);
}

// clear products
let clearProducts = function () {
    products = [];
    localStorage.setItem("products", JSON.stringify(products));
    displayProducts(products);
};

// Clear fields
function clearFields() {
    txtTitle.value = "";
    txtPrice.value = "";
    txtTaxes.value = "";
    txtAds.value = "";
    txtDiscount.value = "";
    txtTotal.textContent = "";
    txtCount.value = "";
    txtCategory.value = "";
}

// search product
let searchedProducts = function (searchBy) {
    let tempProducts = [];
    let keyword = txtSearch.value.toLowerCase();

    for (let i = 0; i < products.length; i++) {
        if (searchBy === "title" && products[i].title.toLowerCase().includes(keyword)) {
            tempProducts.push(products[i]);
        } else if (
            searchBy === "category" &&
            products[i].category.toLowerCase().includes(keyword)
        ) {
            tempProducts.push(products[i]);
        }
    }

    return tempProducts;
};

// Event Listeners
txtPrice.addEventListener("keyup", countTotal);
txtTaxes.addEventListener("keyup", countTotal);
txtAds.addEventListener("keyup", countTotal);
txtDiscount.addEventListener("keyup", countTotal);

btnCreate.addEventListener("click", createProduct);
btnClear.addEventListener("click", clearProducts);

btnSearchTitle.addEventListener("click", () => {
    displayProducts(searchedProducts("title"));
});

btnSearchCategory.addEventListener("click", () => {
    displayProducts(searchedProducts("category"));
});

// Onload
window.onload = loadData;
