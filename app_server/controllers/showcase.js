const showcaseService = require('../services/showcaseService');

const showcasePage = (req, res) => {

    const showcase = showcaseService.getShowcase();

    res.render('showcase', {
        title: 'Showcase',
        showcase
    });
};

module.exports = {
    showcasePage
};