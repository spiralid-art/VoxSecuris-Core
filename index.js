const express = require('express');

const app = express();

const PORT = 3000;

// Routes
const sessionRoutes = require('./routes/session');
const rtcRoutes = require('./routes/rtc');

app.use(express.json());

// Route principale
app.get('/', (req, res) => {

    res.send('VoxSecuris Core Ready');

});

// Gestion des sessions
app.use('/session', sessionRoutes);

// Gestion RTC
app.use('/rtc', rtcRoutes);

// Démarrage
app.listen(PORT, () => {

    console.log(`VoxSecuris Core démarré sur le port ${PORT}`);

});