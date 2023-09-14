const express = require('express');
const { Recipe } = require('../models/RecipeModel.js');
const { validateObjectId } = require('../middlewares/ObjectIdMiddleware.js');

const router = express.Router();
router.use(express.json());

//needs a wrapper
router.get ('/', async (req, res) => {
    try{
        let recipes = await Recipe.find();
        res.status(200).send(recipes); 
    }
    catch{
        res.status(500).res.send(err);
    }
});

router.get ('/:id', [validateObjectId], async (req, res) => {
    
    let recipe = await Recipe.findById(req.params.id)
   
    if (!recipe) res.status(404).res.send({message : 'the recipe with the given id was not found. '});
    
    res.status(200).send(recipe);

});

router.post('/', async (req,res)=> {
    //TODO
});

router.put('/:id',  [validateObjectId], async (req,res)=> {

let result = await Recipe.findByIdAndUpdate(req.params.id)

if(!result) res.satus(404).res.send({message : 'the recipe with the given id was not found'});

res.status(200).send(result);

});

router.patch('/:id', [validateObjectId], async (req,res)=> {

    let recipe = await Recipe.findById(req.params.id)
    
    if(!recipe) res.status(404).res.send({message : 'the recipe with the given id was not found'})
    Object.assign(recipe, req.body);

    recipe = await recipe.save();
    res.status(200).send(recipe);

});


router.delete('/:id', [validateObjectId], async (req,res)=>{

    let result = await Recipe.findByIdAndRemove(req,params.id)

    if(!result) res.status(404).send({message: 'the recipe with the given id was not found'})

    res.status(200).send(result);

});


module.exports = router;
