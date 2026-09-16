const hbs = require("hbs");

hbs.registerHelper('energyWidth', function(level) {
    return (level /5) * 100;
});

hbs.registerHelper('ifEqual', function(a, b, options) {
    return a == b ? options.fn(this) : options.inverse(this);
})

module.exports = hbs;