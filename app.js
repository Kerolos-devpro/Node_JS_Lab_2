//^ app is responsible for preparing middlewares , routes and error handling
const express = require("express");
const morgan = require("morgan");

const notFound = require("./middleware/NotFound.js");
const errorHandler = require("./middleware/errorHandler.js");

const indexRoutes = require("./routes");
const productsRoutes = require("./routes/products.routes");
const categoriesRoutes = require("./routes/categories.routes");
const usersRoutes = require("./routes/users.routes");

const app = express();

//& middle ware pipe line
app.use(morgan("dev"));

//& json body parser without it req.body => undefined
//& it reads the bodyconvert it to object then store it on req.body
app.use(express.json());

//&welcome route
app.use("/", indexRoutes);

app.use("/api/products", productsRoutes);

app.use("/api/categories", categoriesRoutes);

app.use("/api/users", usersRoutes);

//! middleware for not matched endpoints req
app.use(notFound);

//! middleware for any exception occured , next(err)
app.use(errorHandler);

module.exports = app;
