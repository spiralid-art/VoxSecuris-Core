const SessionManager = require('./SessionManager');

class CoreManager {

    start() {

        console.log("");
        console.log("========================================");
        console.log(" VOXSECURIS CORE 0.1");
        console.log(" Communication Engine");
        console.log("========================================");

        const session = SessionManager.createSession();

        console.log("");
        console.log("✓ Core initialisé");
        console.log("✓ Session créée");
        console.log("");
        console.log("Session ID :", session.sessionId);
        console.log("Statut     :", session.status);
        console.log("");

        return session;
    }

}

module.exports = new CoreManager();