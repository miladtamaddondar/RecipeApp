'use strict'

const express = require('express');
const mongoose = require('mongoose');
const { User, validateUser } = require('../../models/UserModel.js');
const { validateObjectId } = require('../../middlewares/ObjectIdMiddleware.js');
const bcrypt = require('bcrypt');
const asyncWrapper = require('../../middlewares/trycatchWrapper.js');
const router = express.Router();
router.use(express.json());

//HTTP Handlers
//TODO: Add middlewares for checking the valid ObjectId format in requests and try/catch block wrapper for handlers.
router.get('/', asyncWrapper(async (req, res) => {
    try{
        let users = await User.find().select('-password');
        return res.status(200).send(users);
    } catch(err) {
        res.status(500).send(err)
    }
    
}));

router.get('/:id/favorite_recipes', [validateObjectId], asyncWrapper(async (req,res) =>{

    let user = await User.findById(req.params.id);

    if (!user) return res.status(404).send({message: 'User with given id was not found'});
    
  //if (!user.favorite_recipes) return res.status (200).send({message : 'user with given id has no favorite recipes'});
    
    res.status(200).send(user.favorite_recipes);

}))


router.get('/:id', [validateObjectId], asyncWrapper(async (req, res) => {

    let user = await User.findById(req.params.id);
    
    if(!user) return res.status(404).send({message: 'User with given id was not found.'});

    const userWithLinks = {
        _id: user.id,
        username: user.username,
        email: user.email,
        favorite_recipes: {
            href: `/users/${user._id}/favorite_recipes`,
            rel: 'favorite_recipes',
            type: 'GET'
        }
    }
    
    res.status(200).send(userWithLinks);
}));

router.post('/',  asyncWrapper(async (req, res) => {
    
    let { error } = validateUser(req.body);
    if(error) return res.status(400).send({message: `Bad request: ${error.details[0].message}`})

    let user = await User.findOne({email: req.body.email});

    if(user) {
        console.log(user);
        return res.status(200).send({message: 'User with given email is already resigstered.'}); 
    }

    let hashed = await bcrypt.hash(req.body.password, 10);

    user = new User({
        username: req.body.username,
        email: req.body.email,
        password: hashed,
        profile_picture: req.body.profile_picture
    })

    let token = await user.signJWT();
    let savedUser = await user.save();

    Object.assign(savedUser._doc, {'x-access-token': token}); 
    // For some reasons can't add object directly to the mongoose results we have to add extra properties to 
    // the _doc property 

    res.status(201).json(savedUser);
}));

router.put('/:id', [validateObjectId], asyncWrapper(async (req, res) => {
    let { error }  = validateUser(req.body);
    if(error) return res.status(400).send({message: `Bad request: ${error.details[0].message}`});
    
    if(req.body.password) {
        const hashed = await bcrypt.hash(req.body.password, 10);
        req.body.password = hashed;
    }

    let user = await User.findByIdAndUpdate(req.params.id, req.body, {new: true});

    if(!user) return res.status(404).send({message: 'User with given id was not found.'});
    res.status(200).send(user);
}));

router.patch('/:id', [validateObjectId], asyncWrapper(async (req, res) => {
    let user = await User.findById(req.params.id);

    if(!user) return res.status(404).send({message: 'user with given id was not found.'});
    Object.assign(user, req.body);

    if(req.body.password) {
        let hashed = await bcrypt.hash(req.body.password, 10);
        user.password = hashed;
    }

    user = await user.save();
    res.status(200).send(user);
}));

router.delete('/:id', [validateObjectId], asyncWrapper(async (req, res) => {    
    let result = await User.findByIdAndRemove(req.params.id);

    if(!result) return res.status(404).send({message: 'User with given id was not fonud.'});
    res.status(200).send(result);
}));

// Exporting the router.
module.exports = router;