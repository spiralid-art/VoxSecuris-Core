const express = require('express');
const SessionManager = require('../core/managers/SessionManager');

const router = express.Router();

// Connexion du client VoxSecuris
router.post('/client/:sessionId', (req, res) => {

    const session = SessionManager.clientConnected(req.params.sessionId);

    if (!session) {

        return res.status(404).json({
            success: false,
            message: 'Session introuvable'
        });

    }

    res.json({
        success: true,
        status: session.status,
        rtc: session.rtc
    });

});

// Connexion du correspondant
router.post('/correspondent/:sessionId', (req, res) => {

    const session = SessionManager.correspondentConnected(req.params.sessionId);

    if (!session) {

        return res.status(404).json({
            success: false,
            message: 'Session introuvable'
        });

    }

    res.json({
        success: true,
        status: session.status,
        rtc: session.rtc
    });

});

module.exports = router;