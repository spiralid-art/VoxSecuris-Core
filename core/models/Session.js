const crypto = require('crypto');
const SessionStatus = require('../constants/SessionStatus');

class Session {

    constructor() {

        const now = Date.now();

        this.sessionId = crypto.randomBytes(16).toString('hex');

        this.url = `https://rtc.voxsecuris.com/${this.sessionId}`;

        this.status = SessionStatus.NEW;

        this.createdAt = new Date(now).toISOString();

        this.expiresAt = new Date(
            now + (3 * 60 * 1000)
        ).toISOString();

        this.clientConnected = false;

        this.correspondentConnected = false;

        this.voiceProtection = false;

        this.version = 1;

    }

}

module.exports = Session;