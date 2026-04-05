const fs = require('fs');
const csv = require('csv-parser');

const getAllData = (req, res) => {
    const results = [];

    fs.createReadStream('./data/water_quality_dataset.csv')
        .pipe(csv())
        .on('data', (data) => results.push(data))
        .on('end', () => res.json(results));
};
console.log("NEW STATS FUNCTION RUNNING");
const getStats = (req, res) => {
    const results = [];

    fs.createReadStream('./data/water_quality_dataset.csv')
        .pipe(csv())
        .on('data', (data) => results.push(data))
        .on('end', () => {

            let safe = 0, notSafe = 0, moderate = 0;

            results.forEach(r => {
                let val = r.Result.trim().toLowerCase();

                if (val === 'safe') safe++;
                else if (val === 'not safe') notSafe++;
                else moderate++;
            });

            res.json({
                total: results.length,
                safe,
                notSafe,
                moderate
            });
        });
};

const getByLocation = (req, res) => {
    const location = req.params.location.toLowerCase();
    const results = [];

    fs.createReadStream('./data/water_quality_dataset.csv')
        .pipe(csv())
        .on('data', (data) => {
            if (data.Location.toLowerCase().includes(location)) {
                results.push(data);
            }
        })
        .on('end', () => res.json(results));
};
// GENERIC CSV READER
const readCSV = (filePath, res) => {
    const results = [];

    fs.createReadStream(filePath)
        .pipe(csv())
        .on('data', (data) => results.push(data))
        .on('end', () => res.json(results));
};

// NEW APIs
const getParameters = (req, res) => {
    readCSV('./data/international_parameters.csv', res);
};

const getMicroorganisms = (req, res) => {
    readCSV('./data/microorganisms.csv', res);
};

const getDiseases = (req, res) => {
    readCSV('./data/diseases.csv', res);
};

const getTreatments = (req, res) => {
    readCSV('./data/treatment.csv', res);
};
module.exports = {
    getAllData,
    getStats,
    getByLocation,
    getParameters,
    getMicroorganisms,
    getDiseases,
    getTreatments
};