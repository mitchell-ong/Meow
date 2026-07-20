const homePage = (req, res) => {
    res.render('index', {
        title: 'Meow',
        message: 'Welcome to Meow!'
    });
};

module.exports = {
    homePage
};