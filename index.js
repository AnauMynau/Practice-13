const express = require('express');
const mongoose = require('mongoose');
const itemsRouter = require('./routes/items'); // Импорт роутов

const app = express();

// Middleware
app.use(express.json());

// MongoDB
mongoose.connect('mongodb://localhost:27017/practice13', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Could not connect to MongoDB', err));


app.use('/api/items', itemsRouter); // Базовый путь

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});