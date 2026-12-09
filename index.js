const express = require('express');
const cors = require('cors');

const app = express();
const funcionarios = require('./db.json');

app.use(cors());
app.use(express.static(__dirname + '/public'));

app.get('/', (_, res) => {
    res.status(200).render('./public')
});

app.get('/funcionarios', (_, res) => {
    
    res.set('Cache-Control', 'no-store');
    res.status(200).json(funcionarios);

});

app.listen(4001, () => {
    console.log("Server running...")
});
