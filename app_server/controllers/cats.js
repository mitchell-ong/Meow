const catService = require('../services/catService');

const catsPage = (req, res) => {

    const cats = catService.getAllCats();

    res.render('cats', {
        title: 'Meet the Breeds',
        cats
    });

};

const catDetailPage = (req, res) => {

    const cat = catService.getCatById(req.params.id);

    if(!cat) {
        return res.status(404).render('error', {
            message: 'Cat breed not found.'
        });
    }

    res.render('cat-detail', {
        title: cat.name,
        cat
    });
};

module.exports = {
    catsPage,
    catDetailPage
};