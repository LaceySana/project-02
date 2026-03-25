const mongodb = require('../database/connect');
const ObjectId = require('mongodb').ObjectId;

const getAllCats = async (req, res) => {
    // #swagger.description = 'See all cat data'
    const result = await mongodb.getDb().db().collection('cats').find();
    result.toArray().then((cats, err) => {
        if (err) {
            res.status(400).json({ message: err });
        }
        res.setHeader('Content-Type', 'application/json');
        res.status(200).json(cats);
    });
};

const getCatById = async (req, res) => {
    // #swagger.description = 'Find cat by id'
    if (!ObjectId.isValid(req.params.id)) {
        res.status(400).json('Must be a valid id to find cat');
    }
    const catId = new ObjectId(req.params.id);
    const result = await mongodb.getDb().db().collection('cats').find({ _id: catId });
    result.toArray().then((cats, err) => {
        if (err) {
            res.status(400).json({ message: err });
        }
        res.setHeader('Content-Type', 'application/json');
        res.status(200).json(cats[0]);
    });
};

const addCat = async (req, res) => {
    // #swagger.description = 'Add new cat'
    /* #swagger.parameters['body'] = {
        in: 'body',
        schema: {
            $gender: 'boy',
            $name: 'Garfield',
            $birthday: '1978-06-19',
            $color: 'orange',
            favoriteFood: 'lasagna',
            favoriteToy: 'Pooky'
        }
    } */
    const { gender, name, birthday, color, favoriteFood, favoriteToy } = req.body;
    const result = await mongodb
        .getDb()
        .db()
        .collection('cats')
        .insertOne({ gender, name, birthday, color, favoriteFood, favoriteToy });
    result.acknowledged
        ? res.status(201).json(result.insertedId)
        : res.status(500).json(result.error || 'An error occurred while adding cat.');
};

const updateCat = async (req, res) => {
    // #swagger.description = 'Update cat by id'
    /* #swagger.parameters['body'] = {
        in: 'body',
        schema: {
            gender: 'boy',
            name: 'Garfield',
            birthday: '1978-06-19',
            color: 'orange',
            favoriteFood: 'lasagna',
            favoriteToy: 'Pooky'
        }
    } */
    if (!ObjectId.isValid(req.params.id)) {
        res.status(400).json('Must be a valid id to update cat');
    }
    const catId = new ObjectId(req.params.id);
    const update = {
        ...(req.body.gender && { gender: req.body.gender }),
        ...(req.body.name && { name: req.body.name }),
        ...(req.body.birthday && { birthday: req.body.birthday }),
        ...(req.body.color && { color: req.body.color }),
        ...(req.body.favoriteFood && { favoriteFood: req.body.favoriteFood }),
        ...(req.body.favoriteToy && { favoriteToy: req.body.favoriteToy })
    };
    const result = await mongodb
        .getDb()
        .db()
        .collection('cats')
        .updateOne({ _id: catId }, { $set: update });
    result.modifiedCount
        ? res.status(201).json('Update successful')
        : res.status(500).json(result.error || 'An error occurred while updating cat.');
};

const deleteCat = async (req, res) => {
    /* #swagger.description = 'Delete cat by id' */
    if (!ObjectId.isValid(req.params.id)) {
        res.status(400).json('Must use a valid cat id to delete contact.');
    }
    const catId = new ObjectId(req.params.id);
    const result = await mongodb.getDb().db().collection('cats').deleteOne({ _id: catId });
    res.setHeader('Content-Type', 'application/json');
    result.deletedCount !== 0
        ? res.status(204).json('cat deleted successfully.')
        : res.status(500).json('No matching cat found.');
};

module.exports = {
    getAllCats,
    getCatById,
    addCat,
    updateCat,
    deleteCat
};
