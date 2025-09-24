require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

const User = require('./models/User');
const Repair = require('./models/Repair');
const Product = require('./models/Product');
const Order = require('./models/Order');

app.listen(process.env.PORT || 5000, () => console.log('Server running'));
