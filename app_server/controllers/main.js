const factService = require('../services/factService');

const homePage = (req, res) => {

    const randomFact = factService.getRandomFact();

    res.render('index', {
        title: 'Meow',
        heading: 'Welcome to Meow',
        message: 'Discover cat breeds, learn about feline care, and meet my favorite cat, Thelma.',
        catFact: randomFact
    });

};

module.exports = {
    homePage
};