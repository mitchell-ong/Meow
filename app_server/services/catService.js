const cats = require('../data/cats');

const getAllCats = () => {
    return cats;
};

const getCatById = (id) => {
    return cats.find(cat => cat.id === id);
};

module.exports = {
    getAllCats,
    getCatById
};