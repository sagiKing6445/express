const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));




// map routes/endpoints
app.get('/', (req, res) => {
  console.log('Received a request at /' + new Date().toISOString());
  res.send('Hello World!');
});

// about page endpoint
app.get('/about', (req, res) => {
  console.log('Received a request at /about' + new Date().toISOString());
  res.send('About Page');
});

// addition endpoint
app.get('/adds', (req, res) => {
  const a = parseFloat(req.query.a);
  const b = parseFloat(req.query.b);    
  const sum = a - b;
  console.log(`Received a request at /add with a=${a}, b=${b} at ` + new Date().toISOString());
  res.send(`Sum: ${sum}`);
});

// addition endpoint for POST
app.post('/add/post', (req, res) => {
  console.log("BODY RECEIVED:", req.body);
  const a = parseFloat(req.body.a);
  const b = parseFloat(req.body.b); 
  const action = req.body.action;
  let sum = 0;
  
  switch(action){
    case "+":
        sum = a+b;
        break;
    case "*":
        sum = a*b;
        break;
    case "-":
        sum = a-b;
        break;
    case "/":
        sum = a/b;
        break;
  }
  console.log(`Received a POST request at /add with a=${a}, b=${b} at ` + new Date().toISOString());
  res.send(`Sum: ${sum}`);
});



// start the server
app.listen(3000);
console.log('Server is running on http://localhost:3000');