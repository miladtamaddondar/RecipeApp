'use strict'

const mongoose = require("mongoose");
const express = require('express');
const { Author } = require('../models/AuthorModel.js');
const { User } = require('../models/UserModel.js');
const { validateObjectId } = require('../middlewares/ObjectIdMiddleware.js');
const { route } = require("./userEndpoints.js");

const router = express.Router();
router.use(express.json());

// HTTP Handlers

router.get('/', (req, res) => {
    //TODO
});

router.get('/:id', [validateObjectId], (req, res) => {
    //TODO
});

router.post('/', (req, res) => {
    //TODO
});

router.put('/:id', [validateObjectId], (req, res) => {
    //TODO
});

router.patch('/:id', [validateObjectId], (req, res) => {
    //TODO
});

router.delete('/', (req, res) => {
    //TODO
});

router.delete('/:id', [validateObjectId], (req, res) => {{
    //TODO
}});


// Exporting the router object.
module.exports = router;