const products = [
    {
        id: 1,
        name: "Basil Seedling",
        category: "seedlings",
        price: 5.00,
        image: "https://dummyimage.com/300x300/2E8B57/fff&text=Basil",
        description: "Fresh aromatic basil, perfect for your windowsill. Easy to grow and delicious in pasta.",
        sunlight: "Direct Sun",
        water: "Daily",
        space: "Windowsill"
    },
    {
        id: 2,
        name: "Mint Seedling",
        category: "seedlings",
        price: 5.00,
        image: "https://dummyimage.com/300x300/2E8B57/fff&text=Mint",
        description: "Fast-growing mint. Great for tea and mojitos. Keep contained as it spreads fast!",
        sunlight: "Partial Shade",
        water: "Regularly",
        space: "Windowsill"
    },
    {
        id: 3,
        name: "Cherry Tomato",
        category: "seedlings",
        price: 6.00,
        image: "https://dummyimage.com/300x300/2E8B57/fff&text=Tomato",
        description: "Compact cherry tomato variety bred for pots.",
        sunlight: "Full Sun",
        water: "Daily",
        space: "Fire Escape"
    },
    {
        id: 4,
        name: "Juniper Bonsai",
        category: "bonsai",
        price: 45.00,
        image: "https://dummyimage.com/300x300/8B4513/fff&text=Juniper",
        description: "A classic starter bonsai. Needs outdoor time during the growing season.",
        sunlight: "Bright Light",
        water: "Check Daily",
        space: "Balcony"
    },
    {
        id: 5,
        name: "Ficus Bonsai",
        category: "bonsai",
        price: 55.00,
        image: "https://dummyimage.com/300x300/8B4513/fff&text=Ficus",
        description: "Forgiving indoor bonsai. Great for beginners.",
        sunlight: "Indirect Light",
        water: "Moderate",
        space: "Desk"
    },
    {
        id: 6,
        name: "Geometric Planter",
        category: "planters",
        price: 15.00,
        image: "https://dummyimage.com/300x300/555/fff&text=Geo+Planter",
        description: "3D printed PLA planter with geometric facets. Includes drainage tray.",
        dimensions: "4x4x4 inches",
        colors: ["White", "Green", "Terracotta"]
    },
    {
        id: 7,
        name: "Voronoi Pot",
        category: "planters",
        price: 20.00,
        image: "https://dummyimage.com/300x300/555/fff&text=Voronoi",
        description: "Intricate voronoi pattern. Inner shell holds the soil.",
        dimensions: "5x5x6 inches",
        colors: ["Black", "Gold"]
    }
];

if (typeof module !== 'undefined') {
    module.exports = products;
}
