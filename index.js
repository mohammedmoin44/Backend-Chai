require('dotenv').config();
const express = require('express');
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
});
app.get('/X', (req, res) => {
  res.send('Welcome to X formerly known as twitter!')
});
app.get('/login', (req, res) => {
  res.send('<h1>This is the login page. Please enter your credentials.</h1>')
})
app.get('/youtube', (req, res) => {
  res.send('<h2>Ek garam chai ki pale ho ko e usko pila ne wale ho.</h2>')
})
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
