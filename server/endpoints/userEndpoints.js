'use strict'

const express = require('express');
const mongoose = require('mongoose');
const { User } = require('../models/UserModel.js');

const router = express.Router();
router.use(express.json());

// HTTP Handlers

router.get('/', (req, res) => {
   // TODO
});

router.get('/:id', (req, res) => {
    // TODO
});

router.post('/', (req, res) => {
    // TODO
});

router.put('/:id', (req, res) => {
    // TODO
});

router.patch('/:id', (req, res) => {
    //TODO
});

router.delete('/:id', (req, res) => {
    //TODO
});

// Exporting the router.
module.exports = router;