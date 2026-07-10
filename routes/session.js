const express = require('express');
const SessionManager = require('../core/managers/SessionManager');

const router = express.Router();

// Création d'une session
router.get('/new', (req, res) => {

    const session = SessionManager.createSession();
console.log(session);
    res.json({
        success: true,
        sessionId: session.sessionId,
        url: session.url,
        status: session.status,
        expiresIn: 180
    });

});

// Vérifie si une session existe
router.get('/:sessionId/exists', (req, res) => {

    const exists = SessionManager.sessionExists(req.params.sessionId);

    res.json({
        success: true,
        exists: exists
    });

});

// Lecture d'une session
router.get('/:sessionId', (req, res) => {

    const session = SessionManager.getSession(req.params.sessionId);

    if (!session) {

        return res.status(404).json({
            success: false,
            message: 'Session introuvable'
        });

    }

    res.json({
        success: true,
        session: session
    });

});

// Suppression d'une session
router.delete('/:sessionId', (req, res) => {

    if (!SessionManager.sessionExists(req.params.sessionId)) {

        return res.status(404).json({
            success: false,
            message: 'Session introuvable'
        });

    }

    SessionManager.deleteSession(req.params.sessionId);

    res.json({
        success: true,
        message: 'Session supprimée'
    });

});

module.exports = router;