const mongoose = require('mongoose');

const authorSchema = new mongoose.Schema({
    _id: {
        type: mongoose.Schema.Types.ObjectId,
        auto: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true 
    },
    published_recipes: {
        // TODO: Needs to add a ref to Recipes model [Not implemented yet.] 
    }

});

const Author = mongoose.model('Author', authorSchema);

module.exports.Author = Author;