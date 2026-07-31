const thelmaService = require("../services/thelmaService");

const thelmaPage = (req, res) => {

    const thelma = thelmaService.getThelma();

    res.render("thelma", {

        title: "Meet Thelma",

        thelma
    });
};

module.exports = {
    thelmaPage
};