const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

const courseRoutes = require('./routes/courseRoutes');

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Halo! Tugas Tracker siap menerima request!');
});

app.use('/courses', courseRoutes);

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});