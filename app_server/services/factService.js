const catFacts = require("../data/catFacts");

const getRandomFact = () => {

    const randomIndex =
        Math.floor(Math.random() * catFacts.length);

    return catFacts[randomIndex];
};

module.exports = {
    getRandomFact
};