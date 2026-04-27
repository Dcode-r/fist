const mongoose = require('mongoose');

async function connectionDB(mongoUrl) {
    return mongoose.connect(mongoUrl);
}

module.exports = { connectionDB };