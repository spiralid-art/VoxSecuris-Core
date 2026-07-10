const fs = require('fs');
const path = require('path');

class StorageManager {

    constructor() {
        this.basePath = path.join(__dirname, '..', '..');
    }

    save(folder, fileName, object) {

        const directory = path.join(this.basePath, folder);

        if (!fs.existsSync(directory)) {
            fs.mkdirSync(directory, { recursive: true });
        }

        const file = path.join(directory, `${fileName}.json`);

        fs.writeFileSync(
            file,
            JSON.stringify(object, null, 2),
            'utf8'
        );

    }

    load(folder, fileName) {

        const file = path.join(
            this.basePath,
            folder,
            `${fileName}.json`
        );

        if (!fs.existsSync(file))
            return null;

        return JSON.parse(
            fs.readFileSync(file, 'utf8')
        );

    }

    exists(folder, fileName) {

        const file = path.join(
            this.basePath,
            folder,
            `${fileName}.json`
        );

        return fs.existsSync(file);

    }

    delete(folder, fileName) {

        const file = path.join(
            this.basePath,
            folder,
            `${fileName}.json`
        );

        if (fs.existsSync(file))
            fs.unlinkSync(file);

    }

}

module.exports = new StorageManager();