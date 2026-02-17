const express = require('express');
const { PrismaClient } = require('@prisma/client');
const jwt = require('jsonwebtoken');
const router = express.Router();
const prisma = new PrismaClient();

const JWT_SECRET = process.env.JWT_SECRET || 'yoursecretkey';

// Middleware to verify JWT
const authenticate = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Unauthorized' });
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.userId = decoded.userId;
        next();
    } catch (error) {
        res.status(401).json({ error: 'Invalid token' });
    }
};

// GET /products (Search + Pagination)
router.get('/', async (req, res) => {
    const { search = '', page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    try {
        const products = await prisma.product.findMany({
            where: {
                OR: [
                    { title: { contains: search } },
                    { description: { contains: search } }
                ]
            },
            skip: parseInt(skip),
            take: parseInt(limit),
            include: {
                favorites: true
            }
        });

        const total = await prisma.product.count({
            where: {
                OR: [
                    { title: { contains: search } },
                    { description: { contains: search } }
                ]
            }
        });

        res.json({
            products,
            pagination: {
                total,
                page: parseInt(page),
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

// GET /products/:id
router.get('/:id', async (req, res) => {
    try {
        const product = await prisma.product.findUnique({
            where: { id: parseInt(req.params.id) },
            include: { favorites: true }
        });
        if (!product) return res.status(404).json({ error: 'Product not found' });
        res.json(product);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

// POST /products (Protected)
router.post('/', authenticate, async (req, res) => {
    const { title, price, description, image } = req.body;
    try {
        const product = await prisma.product.create({
            data: { title, price: parseFloat(price), description, image }
        });
        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ error: 'Invalid data' });
    }
});

// PUT /products/:id (Protected)
router.put('/:id', authenticate, async (req, res) => {
    const { title, price, description, image } = req.body;
    try {
        const product = await prisma.product.update({
            where: { id: parseInt(req.params.id) },
            data: { title, price: parseFloat(price), description, image }
        });
        res.json(product);
    } catch (error) {
        res.status(400).json({ error: 'Invalid data or product not found' });
    }
});

// DELETE /products/:id (Protected)
router.delete('/:id', authenticate, async (req, res) => {
    try {
        await prisma.product.delete({ where: { id: parseInt(req.params.id) } });
        res.json({ message: 'Product deleted' });
    } catch (error) {
        res.status(400).json({ error: 'Product not found' });
    }
});

// Favorites: POST /products/:id/favorite
router.post('/:id/favorite', authenticate, async (req, res) => {
    try {
        const favorite = await prisma.favorite.create({
            data: {
                userId: req.userId,
                productId: parseInt(req.params.id)
            }
        });
        res.json(favorite);
    } catch (error) {
        res.status(400).json({ error: 'Already favorited or product not found' });
    }
});

// Favorites: DELETE /products/:id/favorite
router.delete('/:id/favorite', authenticate, async (req, res) => {
    try {
        await prisma.favorite.delete({
            where: {
                userId_productId: {
                    userId: req.userId,
                    productId: parseInt(req.params.id)
                }
            }
        });
        res.json({ message: 'Removed from favorites' });
    } catch (error) {
        res.status(400).json({ error: 'Not in favorites' });
    }
});

module.exports = router;
