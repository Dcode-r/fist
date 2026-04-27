const { nanoid } = require('nanoid');
const URL = require('../models/urlModel.js');

async function generateUrl(req, res) {
    const { actUrl } = req.body;

    if (!actUrl) {
        return res.status(404).json({ err: 'URL is mandatory' }); 
    }

    const shortUrl = nanoid(10); 

    await URL.create({
        shorturl: shortUrl,    
        actualurl: actUrl      
       
    });

    return res.json({ id: shortUrl });
}

module.exports = { generateUrl }; 