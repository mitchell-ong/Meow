const homePage = (req, res) => {
    res.render('index', {
        title: 'Meow',
        heading: 'Welcome to Meow!',
        message: 'Your home for everything cats.'
    });
};

module.exports = {
    homePage
};