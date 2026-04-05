const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// ✅ ONLY THIS ROUTE
const dataRoutes = require('./routes/dataRoutes');
app.use('/api', dataRoutes);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});