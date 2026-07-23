const catsPage = (req, res) => {
    res.render('cats', {
        title: 'Meet the Breeds'
    });
};

module.exports = {
    catsPage
};