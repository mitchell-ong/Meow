const careService = require('../services/careService');

const carePage = (req, res) => {

    const care = careService.getCare();

    res.render('care', {
        title: 'Caring for Kitty',
        care
    });
};

module.exports = {
    carePage
}