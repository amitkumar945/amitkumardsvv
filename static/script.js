const form = document.getElementById('productForm');
const list = document.getElementById('inventoryList');

// Data Fetching
async function loadInventory() {
    const res = await fetch('/products');
    const data = await res.json();
    list.innerHTML = data.map(p => `
        <tr>
            <td>${p.name}</td>
            <td>₹${p.price}</td>
            <td>${p.qty}</td>
            <td>${p.category}</td>
            <td>${p.brand}</td>
            <td>
                <button onclick="editProduct('${p._id}', '${p.name}', ${p.price}, ${p.qty}, '${p.category}', '${p.brand}')">Edit</button>
                <button class="del" onclick="deleteProduct('${p._id}')">Delete</button>
            </td>
        </tr>
    `).join('');
}

// Save or Update
form.onsubmit = async (e) => {
    e.preventDefault();
    const id = document.getElementById('p_id').value;
    const product = {
        name: document.getElementById('name').value,
        price: document.getElementById('price').value,
        qty: document.getElementById('qty').value,
        category: document.getElementById('category').value,
        brand: document.getElementById('brand').value
    };

    const method = id ? 'PUT' : 'POST';
    const url = id ? `/products/${id}` : '/products';

    await fetch(url, {
        method,
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(product)
    });
    
    form.reset();
    document.getElementById('p_id').value = '';
    loadInventory();
};

async function deleteProduct(id) {
    if(confirm('Delete this product?')) {
        await fetch(`/products/${id}`, { method: 'DELETE' });
        loadInventory();
    }
}

function editProduct(id, name, price, qty, cat, brand) {
    document.getElementById('p_id').value = id;
    document.getElementById('name').value = name;
    document.getElementById('price').value = price;
    document.getElementById('qty').value = qty;
    document.getElementById('category').value = cat;
    document.getElementById('brand').value = brand;
    document.getElementById('saveBtn').innerText = "Update Stock";
}

loadInventory();