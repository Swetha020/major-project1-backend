const {initializeDatabase} = require("./db/db.connect")
initializeDatabase();

const express = require("express")
const app = express()
app.use(express.json())

const Furniture = require("./models/furniture.models");
const Address = require("./models/address.models");
const Order = require("./models/order.models");

const cors = require("cors");
const corsOptions = {
    origin: "*",
    credentials: true,
    optionSuccessStatus: 200,
};
app.use(cors(corsOptions))


async function readAllFurnitures() {
    try {
        const allFurnitures = await Furniture.find()
        return allFurnitures
    } catch (error) {
        throw error
    }
}

app.get("/products", async (req, res) => {
    try {
        const furnitures = await readAllFurnitures()
        if (furnitures.length > 0) {
            res.json(furnitures)
        } else {
            res.status(404).json({
                error: "No Furnitures Found"
            })
        }
    } catch (error) {
        res.status(500).json({
            error: "Failed to fetch data"
        })
    }
})


async function getProductById(furnitureId) {
    try {
        const furniture = await Furniture.findOne({
            _id: furnitureId
        })
        return furniture
    } catch (error) {
        throw error
    }
}

app.get("/products/:productId", async (req, res) => {
    try {
        const furniture = await getProductById(req.params.productId)
        if (furniture) {
            res.json(furniture)
        } else {
            res.status(404).json({
                error: "product not found"
            })
        }
    } catch (error) {
        res.status(500).json({
            error: "Failed to fetch data"
        })

    }
})

async function getAllAddress() {
    try {
        const addresses = await Address.find()
        return addresses
    } catch (error) {
        throw error
    }
}

app.get("/address", async (req, res) => {
    try {
        const addresses = await getAllAddress()
        res.json(addresses)

    } catch (error) {
        res.status(500).json({
            error: "Failed to fetch data"
        })
    }
})


async function addNewAddress(newAddress) {
    try {
        const address = new Address(newAddress)
        const saveAddress = await address.save()
        return saveAddress

    } catch (error) {
        throw error
    }
}

app.post("/address", async (req, res) => {
    try {
        const newAddress = await addNewAddress(req.body)
        res.status(201).json({
            message: "Address added successfully",
            address: newAddress
        })

    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
})

async function deleteAddress(addressId) {
    try {
        const deletedAddress = await Address.findByIdAndDelete(addressId)
        return deletedAddress
    } catch (error) {
        throw error
    }
}

app.delete("/address/:addressId", async (req, res) => {
    try {
        const deletedAddress = await deleteAddress(req.params.addressId)
        res.status(200).json({
            message: "Address deleted successfully.",
            address: deletedAddress
        })

    } catch (error) {
        res.status(500).json({
            error: "Failed deleting data"
        })
    }
})

async function updateAddress(addressId, updateData) {
    try {
        const updatedAddress = await Address.findByIdAndUpdate(addressId, updateData, {
            new: true
        })
        return updatedAddress
    } catch (error) {
        throw error
    }
}

app.post("/address/:addressId", async (req, res) => {
    try {
        const updatedAddress = await updateAddress(req.params.addressId, req.body)
        res.status(200).json(updatedAddress);
    } catch (error) {
        res.status(500).json({
            error: "Error Occured"
        })
    }
})

async function getAllOrders() {
    try {
        const allOrders = await Order.find().populate("items.product")
        return allOrders
    } catch (error) {
        throw error
    }
}

app.get("/orders", async (req, res) => {
    try {
        const orders = await getAllOrders()
        if (orders.length > 0) {
            res.json(orders)
        } else {
            res.status(404).json("No order found")
        }
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
})

async function addOrder(newOrder) {
    try {
        const order = new Order(newOrder)
        const saveOrder = await order.save()
        return saveOrder

    } catch (error) {
        throw error
    }
}

app.post("/orders", async (req, res) => {
    try {
        const newOrder = await addOrder(req.body)
        res.status(200).json({message: "Order placed successfully",order: newOrder})
    } catch (error) {
        res.status(500).json({error: error})
    }
})
const PORT = 3000
app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`)
})