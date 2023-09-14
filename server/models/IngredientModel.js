let mongoose = require('mongoose');
const Joi = require('joi');

let ingredientSchema = new mongoose.Schema({
    _id: {
        type: mongoose.Schema.Types.ObjectId,
        auto: true
    },
    name: {
        type: String,
        required: true,
    },
    unit_of_measurement: {
        type: String,
        required: true,
        
    },
});

function validateIngredient (ing){
    const Schema = Joi.Object({
        name : Joi.String().required(),
        unit_of_measurement : Joi.String.required()
    })

    return Schema.valildate(ing)
}
let Ingredient = mongoose.model('Ingredient', ingredientSchema);

module.exports.Ingredient = Ingredient;
module.exports.validateIngredient = validateIngredient