const fs = require('fs');
const path = require('path');

class Logger {

    constructor() {

        this.basePath = path.join(__dirname, '..');

        this.logsPath = path.join(
            this.basePath,
            'logs'
        );

    }