const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
    // Clear existing data
    await prisma.favorite.deleteMany({});
    await prisma.product.deleteMany({});
    await prisma.user.deleteMany({});

    // Create Users
    const hashedPassword1 = await bcrypt.hash('password123', 10);
    const user1 = await prisma.user.create({
        data: { email: 'user1@example.com', password: hashedPassword1, name: 'John Doe' }
    });

    const hashedPassword2 = await bcrypt.hash('secret456', 10);
    const user2 = await prisma.user.create({
        data: { email: 'user2@example.com', password: hashedPassword2, name: 'Jane Smith' }
    });

    // Create Products
    const products = [
        { title: 'Mechanical Keyboard', price: 99.99, description: 'RGB backlit mechanical keyboard with blue switches.', image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500' },
        { title: 'Gaming Mouse', price: 49.99, description: 'Ergonomic gaming mouse with 12000 DPI sensor.', image: 'https://images.unsplash.com/photo-1527814732934-940a6b7045b4?w=500' },
        { title: 'UltraWide Monitor', price: 349.99, description: '34-inch curved ultra-wide monitor for immersive gaming.', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500' },
        { title: 'Noise Cancelling Headphones', price: 199.99, description: 'Premium wireless headphones with active noise cancellation.', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500' },
        { title: 'Smart Watch', price: 149.99, description: 'Fitness tracker and smartwatch with heart rate monitor.', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500' },
        { title: 'Portable Power Bank', price: 29.99, description: '20000mAh portable charger with fast charging support.', image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500' },
        { title: 'Wireless Earbuds', price: 79.99, description: 'Compact TWS earbuds with deep bass and long battery life.', image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500' },
        { title: 'USB-C Hub', price: 39.99, description: '7-in-1 multi-port adapter for laptops.', image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500' },
        { title: 'Desk Lamp', price: 24.99, description: 'LED desk lamp with adjustable brightness and color temperature.', image: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?w=500' },
        { title: 'Laptop Backpack', price: 59.99, description: 'Water-resistant backpack with 15.6-inch laptop compartment.', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500' }
    ];

    for (const product of products) {
        await prisma.product.create({ data: product });
    }

    console.log('Seed data created successfully');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
