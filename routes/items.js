const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

// 1. GET /api/items
router.get('/', async (req, res) => {
    try {
        const items = await Item.find();
        res.status(200).json(items); // 200 OK
    } catch (err) {
        res.status(500).json({ error: err.message }); // 500 Server Error
    }
});

// 2. GET /api/items/:id
router.get('/:id', async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);
        if (!item) {
            return res.status(404).json({ message: 'Item not found' }); // 404 Not Found
        }
        res.status(200).json(item);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 3. POST /api/items
router.post('/', async (req, res) => {
    try {
        const newItem = new Item({
            name: req.body.name,
            description: req.body.description,
            price: req.body.price
        });

        const savedItem = await newItem.save();
        res.status(201).json(savedItem); // 201 Created
    } catch (err) {
        res.status(400).json({ error: err.message }); // 400 Bad Request
    }
});

// 4. PUT /api/items/:id
router.put('/:id', async (req, res) => {
    try {
        const updatedItem = await Item.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true,
                overwrite: true
            }
        );

        if (!updatedItem) {
            return res.status(404).json({ message: 'Item not found' });
        }
        res.status(200).json(updatedItem);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// 5. PATCH /api/items/:id
router.patch('/:id', async (req, res) => {
    try {

        const updatedItem = await Item.findByIdAndUpdate(
            req.params.id,
            { $set: req.body }, // $set updates only the specified fields
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedItem) {
            return res.status(404).json({ message: 'Item not found' });
        }
        res.status(200).json(updatedItem);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// 6. DELETE /api/items/:id –
router.delete('/:id', async (req, res) => {
    try {
        const deletedItem = await Item.findByIdAndDelete(req.params.id);
        if (!deletedItem) {
            return res.status(404).json({ message: 'Item not found' });
        }
        // 204 No Content -
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;