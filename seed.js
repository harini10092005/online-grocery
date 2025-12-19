const mongoose = require("mongoose");
const Category = require("./models/Category");

async function seed() {
    await Category.deleteMany();
    await Category.insertMany([
        { name: "Spices & Masala", items: [
            { name: "Turmeric Powder", price: 150, unit: "pack" },
            { name: "Chili Powder", price: 120, unit: "pack" },
            { name: "Coriander Powder", price: 100, unit: "pack" },
            { name: "Cumin Seeds", price: 180, unit: "pack" },
            { name: "Black Pepper", price: 300, unit: "pack" },
            { name: "Cloves", price: 250, unit: "pack" },
            { name: "Cinnamon Sticks", price: 200, unit: "pack" },
            { name: "Garam Masala", price: 220, unit: "pack" }
        ]},
        { name: "Vegetables", items: [
            { name: "Tomato", price: 30, unit: "kg" },
            { name: "Potato", price: 25, unit: "kg" },
            { name: "Onion", price: 35, unit: "kg" },
            { name: "Carrot", price: 60, unit: "kg" },
            { name: "Spinach", price: 20, unit: "bunch" }
        ]},
        { name: "Beverages", items: [
            { name: "Juice", price: 120, unit: "bottle" },
            { name: "Coffee", price: 200, unit: "pack" },
            { name: "Tea", price: 150, unit: "pack" },
            { name: "Soda", price: 50, unit: "bottle" },
            { name: "Mineral Water", price: 30, unit: "bottle" }
        ]},
        { name: "Snacks", items: [
            { name: "Chips", price: 30, unit: "pack" },
            { name: "Biscuits", price: 40, unit: "pack" },
            { name: "Nuts", price: 250, unit: "kg" },
            { name: "Cookies", price: 80, unit: "pack" },
            { name: "Popcorn", price: 60, unit: "pack" }
        ]},
        { name: "Dairy", items: [
            { name: "Milk", price: 60, unit: "liter" },
            { name: "Curd", price: 50, unit: "cup" },
            { name: "Cheese", price: 400, unit: "kg" },
            { name: "Butter", price: 200, unit: "pack" },
            { name: "Yogurt", price: 45, unit: "cup" }
        ]},
        { name: "Masala & Spice Blends", items: [
            { name: "Sambar Powder", price: 180, unit: "pack" },
            { name: "Goda Masala", price: 200, unit: "pack" },
            { name: "Tandoori Masala", price: 190, unit: "pack" },
            { name: "Hing (Asafoetida)", price: 250, unit: "pack" },
            { name: "Fenugreek Seeds", price: 160, unit: "pack" },
            { name: "Mustard Seeds", price: 140, unit: "pack" },
            { name: "Poppy Seeds", price: 220, unit: "pack" },
            { name: "Sesame Seeds", price: 180, unit: "pack" },
            { name: "Cardamom", price: 350, unit: "pack" },
            { name: "Bay Leaves", price: 120, unit: "pack" }
        ]},
        { name: "Frozen", items: [
            { name: "Frozen Veg Mix", price: 150, unit: "pack" },
            { name: "Ice Cream", price: 120, unit: "tub" },
            { name: "Frozen Pizza", price: 300, unit: "piece" },
            { name: "French Fries", price: 90, unit: "pack" },
            { name: "Chicken Nuggets", price: 250, unit: "pack" }
        ]},
        { name: "Household", items: [
            { name: "Detergent", price: 180, unit: "pack" },
            { name: "Dishwash", price: 120, unit: "bottle" },
            { name: "Toilet Paper", price: 200, unit: "pack" },
            { name: "Cleaning Spray", price: 150, unit: "bottle" },
            { name: "Garbage Bags", price: 80, unit: "pack" }
        ]},
        { name: "Personal Care", items: [
            { name: "Shampoo", price: 180, unit: "bottle" },
            { name: "Soap", price: 40, unit: "bar" },
            { name: "Toothpaste", price: 90, unit: "tube" },
            { name: "Deodorant", price: 220, unit: "can" },
            { name: "Lotion", price: 250, unit: "bottle" }
        ]},
        { name: "Spices & Oils", items: [
            { name: "Salt", price: 20, unit: "pack" },
            { name: "Turmeric", price: 150, unit: "pack" },
            { name: "Cooking Oil", price: 220, unit: "liter" },
            { name: "Pepper", price: 300, unit: "pack" },
            { name: "Coriander Powder", price: 120, unit: "pack" }
        ]},
        { name: "Grains & Masalas", items: [
            { name: "Basmati Rice", price: 180, unit: "kg" },
            { name: "Wheat Flour", price: 40, unit: "kg" },
            { name: "Gram Flour (Besan)", price: 120, unit: "kg" },
            { name: "Moong Dal", price: 160, unit: "kg" },
            { name: "Chana Dal", price: 150, unit: "kg" },
            { name: "Toor Dal", price: 170, unit: "kg" },
            { name: "Red Chili Powder", price: 200, unit: "kg" },
            { name: "Garam Masala Blend", price: 250, unit: "pack" },
            { name: "Sambhar Powder", price: 180, unit: "pack" },
            { name: "Hing Powder", price: 350, unit: "pack" }
        ]}
    ]);

    console.log("Categories Inserted Successfully!");
}

// If run directly, connect to DB and run seed then exit
if (require.main === module) {
    mongoose.connect("mongodb://127.0.0.1:27017/grocery")
        .then(async () => {
            console.log("Database Connected for Seeding");
            try {
                await seed();
            } catch (e) {
                console.error(e);
            } finally {
                mongoose.disconnect();
                process.exit();
            }
        })
        .catch(err => {
            console.log(err);
            process.exit(1);
        });
}

module.exports = { seed };
