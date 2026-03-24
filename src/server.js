const express = require('express');
const cors = require('cors');
const app = express();
const port = 3001;

app.use(express.json({ limit: '10mb' }));

app.use(express.urlencoded({ extended: true, limit: '10mb' }))

app.use(cors());
app.use('/api', require('./router/api'));


app.listen(port, () => {
    console.log(`Đã nghe port = ${port}`);
})