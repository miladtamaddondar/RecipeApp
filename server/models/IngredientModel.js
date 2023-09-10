let mongoose = require('mongoose');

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
        type: Number,
        required: true,
        
    },
});

let Ingredient = mongoose.model('Ingredient', ingredientSchema);

module.exports.Ingredient = Ingredient;