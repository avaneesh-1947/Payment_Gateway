import app from './server.js';

app.get('/', (req, res) => {
  res.send('chal raha hai bhai');
});

app.listen(5000, () => {
  console.log('Server is running on port 5000');
}); 
