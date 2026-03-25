const validator = require('../helpers/validate');

const saveDog = (req, res, next) => {
    const validationRule = {
        breed: 'required|string',
        gender: 'required|string',
        name: 'required|string',
        birthday: 'required|string',
        color: 'required|string',
        favoriteFood: 'string',
        favoriteToy: 'string'
    };

    validator(req.body, validationRule, {}, (err, status) => {
        if (!status) {
            res.status(412).send({
                success: false,
                message: 'Validation failed',
                data: err
            });
        } else {
            next();
        }
    });
};

const saveCat = (req, res, next) => {
    const validationRule = {
        gender: 'required|string',
        name: 'required|string',
        birthday: 'required|string',
        color: 'required|string',
        favoriteFood: 'string',
        favoriteToy: 'string'
    };

    validator(req.body, validationRule, {}, (err, status) => {
        if (!status) {
            res.status(412).send({
                success: false,
                message: 'Validation failed',
                data: err
            });
        } else {
            next();
        }
    });
};

module.exports = {
    saveDog,
    saveCat
};
