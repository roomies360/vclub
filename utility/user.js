const fs = require('fs');
const filePath = 'viewers.json';

const incrementUser = () => {
    if(fs.existsSync(filePath)){
        let data = JSON.parse(fs.readFileSync(filePath));
        data["viewers"] += 1;
        fs.writeFileSync(filePath, JSON.stringify(data));
    }
}

module.exports = {incrementUser};