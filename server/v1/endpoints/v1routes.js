const authorEndpoints = require('./authorEndpoints.js');
const userEndpoints = require('./userEndpoints.js');
const ingredientEndpoints = require('./ingredientEndpoint.js');
const recipeEndpoints = require('./RecipeEndpoint.js');
const loginEndpoint = require('./login.js');

module.exports = function(app) {
    app.use('/v1/authors', authorEndpoints);
    app.use('/v1/users', userEndpoints);
    app.use('/v1/recipes', recipeEndpoints);
    app.use('/v1/ingredients', ingredientEndpoints);
    app.use('/v1/login', loginEndpoint);
}