const userServices = require('../services/user.service')

async function userCreate(req, res, next) {

    try {
        const { name, rollNum, email } = req.body;
        const user = await userServices.userCreate(name, rollNum, email);
        console.log("req.body", user)
        return res.status(201).json({ data: user })
    } catch (err) {
        next(err);
    }
}

module.exports = {
    userCreate
}