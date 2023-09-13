'use strict'

const express = require('express');
const mongoose = require('mongoose');
const { User, validateUser } = require('../models/UserModel.js');

const router = express.Router();
router.use(express.json());

// HTTP Handlers
//TODO: Add middlewares for checking the valid ObjectId format in requests and try/catch block wrapper for handlers.
router.get('/', async (req, res) => {
    try{
        let users = await User.find().select('-password');
        return res.status(200).send(users);
    } catch(err) {
        res.status(500).send(err)
    }
    
});

router.get('/:id', async (req, res) => {
    if(!mongoose.isValidObjectId(req.params.id)) return res.status(404).send({message: 'User with given id was not found.'});

    let user = await User.findById(req.params.id);
    
    if(!user) return res.status(404).send({message: 'User with given id was not found.'});
    
    res.status(200).send(user);
});

router.post('/', async (req, res) => {
    //?Ask a bout appropriate response code?
    let { error } = validateUser(req.body);
    if(error) return res.status(400).send({message: `Bad request: ${error.details[0].message}`})

    let user = await User.findOne({email: req.body.email});

    if(user) {
        console.log(user);
        return res.status(200).send({message: 'User with given email is already resigstered.'}); 
    }

    user = new User({
        username: req.body.username,
        email: req.body.email,
        password: req.body.password,
        profile_picture: req.body.profile_picture
    })

    let result = await user.save();
    res.status(200).send(result);
});

router.put('/:id', async (req, res) => {
    let { error }  = validateUser(req.body);
    if(error) return res.status(400).send({message: `Bad request: ${error.details[0].message}`});
    // TODO:: implement encryption for password later (in case that user has changed).
    if(!mongoose.isValidObjectId(req.params.id)) return res.status(404).send({message: 'User with given id was not found'});

    let user = await User.findByIdAndUpdate(req.params.id, req.body, {new: true});

    if(!user) return res.status(404).send({message: 'User with given id was not found.'});
    res.status(200).send(user);
});

router.patch('/:id', async (req, res) => {
    if(!mongoose.isValidObjectId(req.params.id)) return res.status(404).send({message: 'User with given id was not found'});

    let user = await User.findById(req.params.id);

    if(!user) return res.status(404).send({message: 'user with given id was not found.'});
    Object.assign(user, req.body);

    user = await user.save();
    res.status(200).send(user);
});

router.delete('/:id', async (req, res) => {
    if(!mongoose.isValidObjectId(req.params.id)) return res.status(404).send({message: 'User with given id was not found.'});
    
    let result = await User.findByIdAndRemove(req.params.id);

    if(!result) return res.status(404).send({message: 'User with given id was not fonud.'});
    res.status(200).send(result);
});

// Exporting the router.
module.exports = router;