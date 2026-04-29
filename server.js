const express = require('express');
const cors = require('cors');
const app = express();
const port = 8000;



app.use(cors());


// importing files
const error = require('./middleware/error');
const categories = require('./routes/categories');
const profile  = require('./routes/profile');
const user = require("./routes/user");
const auth = require("./routes/auth");
const todo = require("./routes/todos");


app.use(express.json());

// router middleware 
app.use('/categories', categories);
app.use('/profile', profile)
app.use('/user', user)
app.use('/todos', todo)
app.use('/auth', auth)



app.listen(port, () => console.log(`Todo App listening on port ${port}!`))
