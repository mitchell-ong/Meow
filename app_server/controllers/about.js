const aboutPage = (req, res) => {
    res.render('about', {
        title: 'About Meow'
    });
};

module.exports = {
    aboutPage
};