const express = require('express');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static(__dirname + '/public'));

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY
);

app.get('/api/vin/:vin', async (req, res) => {
    const vin = req.params.vin.toUpperCase();

    if (!/^[A-HJ-NPR-Z0-9]{17}$/.test(vin)) {
        return res.status(400).json({ error: 'Invalid VIN' });
    }

    try {
        const response = await fetch(
            `https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/${vin}?format=json`
        );

        if (!response.ok) {
            throw new Error('API request failed');
        }

        const data = await response.json();
        const vehicle = data.Results[0];

        res.json({
            vin: vin,
            make: vehicle.Make,
            model: vehicle.Model,
            year: Number(vehicle.ModelYear) || null,
            body_type: vehicle.BodyClass,
            manufacturer: vehicle.Manufacturer,
            engine: vehicle.DisplacementL
                ? `${vehicle.DisplacementL} L`
                : 'Unknown'
        });
    } catch (error) {
        res.status(500).json({ error: 'Unable to retrieve vehicle' });
    }
});

app.get('/api/vehicles', async (req, res) => {
    const { data, error } = await supabase
        .from('vehicles')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        return res.status(500).json({ error: error.message });
    }

    res.json(data);
});

app.post('/api/vehicles', async (req, res) => {
    const { vin, make, model, year, body_type, manufacturer, engine } = req.body;

    if (!/^[A-HJ-NPR-Z0-9]{17}$/.test(vin || '')) {
        return res.status(400).json({ error: 'Invalid VIN' });
    }

    const { data, error } = await supabase
        .from('vehicles')
        .insert({ vin, make, model, year, body_type, manufacturer, engine })
        .select();

    if (error) {
        return res.status(500).json({ error: error.message });
    }

    res.status(201).json(data);
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});

module.exports = app;