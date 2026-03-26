const mongodb = require('../database/connect');
const ObjectId = require('mongodb').ObjectId;

const getAllDogs = async (req, res) => {
    // #swagger.description = 'See all dog data'
    try {
        const result = await mongodb.getDb().db().collection('dogs').find();
        result.toArray().then((dogs, err) => {
            if (err) {
                res.status(400).json({ message: err });
            }
            res.setHeader('Content-Type', 'application/json');
            res.status(200).json(dogs);
        });
    } catch (error) {
        res.status(500).json({ message: 'An error has occurred.', error });
    }
};

const getDogById = async (req, res) => {
    // #swagger.description = 'Find dog by id'
    try {
        if (!ObjectId.isValid(req.params.id)) {
            res.status(400).json('Must be a valid id to find dog');
        }
        const dogId = new ObjectId(req.params.id);
        const result = await mongodb.getDb().db().collection('dogs').find({ _id: dogId });
        result.toArray().then((dogs, err) => {
            if (err) {
                res.status(400).json({ message: err });
            }
            res.setHeader('Content-Type', 'application/json');
            if (!dogs.length) {
                res.status(404).json({ message: 'No matching id found' });
            }
            res.status(200).json(dogs[0]);
        });
    } catch (error) {
        res.status(500).json({ message: 'An error has occurred.', error });
    }
};

const addDog = async (req, res) => {
    // #swagger.description = 'Add new dog'
    /* #swagger.parameters['body'] = {
        in: 'body',
        schema: {
            $breed: 'Dalmatian',
            $gender: 'boy',
            $name: 'Spot',
            $birthday: '2026-01-01',
            $color: 'white and black',
            favoriteFood: 'peanut butter',
            favoriteToy: 'bone'
        }
    } */
    try {
        const { breed, gender, name, birthday, color, favoriteFood, favoriteToy } = req.body;
        const result = await mongodb
            .getDb()
            .db()
            .collection('dogs')
            .insertOne({ breed, gender, name, birthday, color, favoriteFood, favoriteToy });
        result.acknowledged
            ? res.status(201).json(result.insertedId)
            : res.status(500).json(result.error || 'An error occurred while adding dog.');
    } catch (error) {
        res.status(500).json({ message: 'An error has occurred.', error });
    }
};

const updateDog = async (req, res) => {
    // #swagger.description = 'Update dog by id'
    /* #swagger.parameters['body'] = {
        in: 'body',
        schema: {
            breed: 'Dalmatian',
            gender: 'boy',
            name: 'Spot',
            birthday: '2026-01-01',
            color: 'white and black',
            favoriteFood: 'peanut butter',
            favoriteToy: 'bone'
        }
    } */
    try {
        if (!ObjectId.isValid(req.params.id)) {
            res.status(400).json('Must be a valid id to update dog');
        }
        const dogId = new ObjectId(req.params.id);
        const update = {
            ...(req.body.breed && { breed: req.body.breed }),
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
            .collection('dogs')
            .updateOne({ _id: dogId }, { $set: update });
        result.modifiedCount
            ? res.status(201).json('Update successful')
            : res.status(500).json(result.error || 'An error occurred while updating dog.');
    } catch (error) {
        res.status(500).json({ message: 'An error has occurred.', error });
    }
};

const deleteDog = async (req, res) => {
    /* #swagger.description = 'Delete dog by id' */
    try {
        if (!ObjectId.isValid(req.params.id)) {
            res.status(400).json('Must use a valid dog id to delete contact.');
        }
        const dogId = new ObjectId(req.params.id);
        const result = await mongodb.getDb().db().collection('dogs').deleteOne({ _id: dogId });
        res.setHeader('Content-Type', 'application/json');
        result.deletedCount !== 0
            ? res.status(204).json('Dog deleted successfully.')
            : res.status(500).json('No matching dog found.');
    } catch (error) {
        res.status(500).json({ message: 'An error has occurred.', error });
    }
};

module.exports = {
    getAllDogs,
    getDogById,
    addDog,
    updateDog,
    deleteDog
};
