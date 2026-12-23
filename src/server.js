const express = require("express");

const app = express();
const PORT = 5000;

// Middleware to accept JSON request bodies
app.use(express.json());

// In-memory product storage with 10 sample products
let products = [
    {
        id: 1,
        name: "Samsung Galaxy S24",
        price: 850000,
        description: "Samsung smartphone with 256GB storage"
    },
    {
        id: 2,
        name: "Apple iPhone 15",
        price: 950000,
        description: "Apple smartphone with 128GB storage"
    },
    {
        id: 3,
        name: "HP Pavilion Laptop",
        price: 1350000,
        description: "Updated HP Pavilion laptop with Intel Core i7 processor and 16GB RAM"
    },
    {
        id: 4,
        name: "Dell Wireless Mouse",
        price: 18000,
        description: "Ergonomic wireless mouse with USB receiver"
    },
    {
        id: 5,
        name: "JBL Bluetooth Speaker",
        price: 75000,
        description: "Portable Bluetooth speaker with powerful sound"
    },
    {
        id: 6,
        name: "Sony Headphones",
        price: 95000,
        description: "Wireless noise-cancelling headphones"
    },
    {
        id: 7,
        name: "Samsung 43-inch Smart TV",
        price: 650000,
        description: "43-inch Full HD Smart Television"
    },
    {
        id: 8,
        name: "Logitech Keyboard",
        price: 25000,
        description: "USB wired keyboard for desktop computers"
    },
    {
        id: 9,
        name: "Anker Power Bank",
        price: 45000,
        description: "20000mAh portable fast-charging power bank"
    },
    {
        id: 10,
        name: "Oraimo Smart Watch",
        price: 55000,
        description: "Smart watch with fitness tracking and heart rate monitoring"
    }
];

let nextId = 11;

// Welcome route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to the Product CRUD API",
        status: "Server is running successfully"
    });
});

// CREATE - Add a new product
app.post("/api/products", (req, res) => {
    const { name, price, description } = req.body;

    if (!name || price === undefined || !description) {
        return res.status(400).json({
            message: "Name, price, and description are required"
        });
    }

    if (typeof price !== "number" || price <= 0) {
        return res.status(400).json({
            message: "Price must be a positive number"
        });
    }

    const newProduct = {
        id: nextId++,
        name,
        price,
        description
    };

    products.push(newProduct);

    res.status(201).json({
        message: "Product created successfully",
        product: newProduct
    });
});

// READ - Get all products
app.get("/api/products", (req, res) => {
    res.status(200).json({
        message: "Products retrieved successfully",
        count: products.length,
        products
    });
});

// READ - Get a product by ID
app.get("/api/products/:id", (req, res) => {
    const id = Number(req.params.id);
    const product = products.find((item) => item.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.status(200).json({
        message: "Product retrieved successfully",
        product
    });
});

// UPDATE - Update a product by ID
app.put("/api/products/:id", (req, res) => {
    const id = Number(req.params.id);
    const { name, price, description } = req.body;

    const product = products.find((item) => item.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    if (!name || price === undefined || !description) {
        return res.status(400).json({
            message: "Name, price, and description are required"
        });
    }

    if (typeof price !== "number" || price <= 0) {
        return res.status(400).json({
            message: "Price must be a positive number"
        });
    }

    product.name = name;
    product.price = price;
    product.description = description;

    res.status(200).json({
        message: "Product updated successfully",
        product
    });
});

// DELETE - Delete a product by ID
app.delete("/api/products/:id", (req, res) => {
    const id = Number(req.params.id);
    const productIndex = products.findIndex((item) => item.id === id);

    if (productIndex === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const deletedProduct = products.splice(productIndex, 1)[0];

    res.status(200).json({
        message: "Product deleted successfully",
        product: deletedProduct
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
