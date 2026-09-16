var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var hbs = require('hbs');
var hbs = require('./app_server/helpers/helpers');

var indexRouter = require('./app_server/routes/index');
var usersRouter = require('./app_server/routes/users');
var catsRouter = require('./app_server/routes/cats');
var aboutRouter = require('./app_server/routes/about');
var contactRouter = require('./app_server/routes/contact');
var thelmaRouter = require('./app_server/routes/thelma');
var careRouter = require("./app_server/routes/care");
var showcaseRouter = require("./app_server/routes/showcase");
var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/cats', catsRouter);
app.use('/about', aboutRouter);
app.use('/contact', contactRouter);
app.use('/thelma', thelmaRouter);
app.use('/care', careRouter);
app.use('/showcase', showcaseRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

hbs.registerPartials
  (path.join(__dirname, 'app_server', 'views', 'partials'));

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
