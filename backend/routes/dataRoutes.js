const express = require('express');
const router = express.Router();

const {
    getAllData,
    getStats,
    getByLocation,
    getParameters,
    getMicroorganisms,
    getDiseases,
    getTreatments
} = require('../controllers/dataControllers');

router.get('/data', getAllData);
router.get('/stats', getStats);
router.get('/location/:location', getByLocation);
router.get('/parameters', getParameters);
router.get('/microorganisms', getMicroorganisms);
router.get('/diseases', getDiseases);
router.get('/treatments', getTreatments);

module.exports = router;