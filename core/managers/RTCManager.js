const agoraToken = require('agora-token');
const config = require('../../config/agora');

class RTCManager {

    createConnection(session) {

        const channel = session.sessionId;

        const uid = 0;

        const expireTime = Math.floor(Date.now() / 1000) + config.TOKEN_EXPIRATION;

        const token = agoraToken.RtcTokenBuilder.buildTokenWithUid(

            config.APP_ID,

            config.APP_CERTIFICATE,

            channel,

            uid,

            agoraToken.RtcRole.PUBLISHER,

            expireTime

        );

        return {

            channel,

            uid,

            token,

            expiresAt: expireTime

        };

    }

}

module.exports = new RTCManager();