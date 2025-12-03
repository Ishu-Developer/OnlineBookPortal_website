function addToCart(bookName) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let priceMap = {
        // CSE Books
        "Data Structure": 230,
        "Computer Organisation and Architure": 716.5,
        "Cyber Security": 607,
        "Discrete Maths and Logic": 835,
        "Digital Electronics": 420,

        // Mechanical Engineering Books
        "Thermodynamics for Engineers": 1420,
        "Fluid Mechanics and Hydraulic Machines": 1100,
        "MATERIALS ENGINEERING": 1560,

        // Electrical & Electronics Engineering Books
        "ElementsofElectromagnetic": 832,
        "Electrical & Electronic Measurement & Instrument": 1250,
        "Analysis of Linear System": 950,

        // Civil Engineering Books
        "ENGINEERING MECHANICS": 1250,
        "Surveying and Levelling, Vol. I and II": 425,
        "Introduction to Fluid Mechanics": 1167
    };

    // Check if item already exists
    let existing = cart.find(item => item.name === bookName);
    if (existing) {
        existing.quantity += 1;
    } else {
        // Add new item with price lookup fallback
        cart.push({
            name: bookName,
            price: priceMap[bookName] || 0,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(bookName + " added to cart!");
}
