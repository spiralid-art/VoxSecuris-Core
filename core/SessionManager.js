const fs = require('fs');
const path = require('path');

class SessionManager {

    static create() {

        const sessionId = Math.random().toString(36).substring(2, 12);

        const session = {

            sessionId,

            status: "waiting",

            createdAt: new Date().toISOString(),

            expiresAt: new Date(Date.now() + 180000).toISOString(),

            rtcConnected: false,

            voiceProtection: false

        };

        const file = path.join(__dirname, '..', 'sessions', `${sessionId}.json`);

        fs.writeFileSync(file, JSON.stringify(session, null, 2));

        return session;

    }

}

module.exports = SessionManager;