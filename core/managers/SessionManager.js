const Session = require('../models/Session');
const SessionStatus = require('../constants/SessionStatus');
const StorageManager = require('../storage/StorageManager');
const RTCManager = require('./RTCManager');

class SessionManager {

    createSession() {

        const session = new Session();

        session.status = SessionStatus.WAITING;

        session.rtc = RTCManager.createConnection(session);

        StorageManager.save(
            "sessions",
            session.sessionId,
            session
        );

        return session;

    }

    clientConnected(sessionId) {

        const session = this.getSession(sessionId);

        if (!session)
            return null;

        session.clientConnected = true;

        session.status = session.correspondentConnected
            ? SessionStatus.CALL_ACTIVE
            : SessionStatus.CLIENT_CONNECTED;

        StorageManager.save(
            "sessions",
            session.sessionId,
            session
        );

        return session;

    }

    correspondentConnected(sessionId) {

        const session = this.getSession(sessionId);

        if (!session)
            return null;

        session.correspondentConnected = true;

        session.status = session.clientConnected
            ? SessionStatus.CALL_ACTIVE
            : SessionStatus.CORRESPONDENT_CONNECTED;

        StorageManager.save(
            "sessions",
            session.sessionId,
            session
        );

        return session;

    }

    endCall(sessionId) {

        const session = this.getSession(sessionId);

        if (!session)
            return false;

        session.status = SessionStatus.CALL_ENDED;

        StorageManager.save(
            "sessions",
            session.sessionId,
            session
        );

        StorageManager.delete(
            "sessions",
            session.sessionId
        );

        return true;

    }

    getSession(sessionId) {

        return StorageManager.load(
            "sessions",
            sessionId
        );

    }

    sessionExists(sessionId) {

        return StorageManager.exists(
            "sessions",
            sessionId
        );

    }

    deleteSession(sessionId) {

        StorageManager.delete(
            "sessions",
            sessionId
        );

    }

}

module.exports = new SessionManager();