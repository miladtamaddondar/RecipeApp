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

//TODO :: Implement error middlreware + try/catch wrapper[].

router.get('/', async (req, res) => {
    try{
        let authors = await Author.find().populate({path: 'user', select: '-password'});
    
        res.status(200).send(authors);
    } catch(err){
        res.status(500).send({message: 'Something failed'});
    }
});

router.get('/:id', [validateObjectId], async (req, res) => {

    let author = await Author.findById(req.params.id).populate({path: 'user', select: '-password'});

    if(!author) return res.status(404).send({message: 'Author with given id was not found.'});
    
    res.status(200).send(author);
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