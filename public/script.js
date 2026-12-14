let currentVehicle = null;

const form = document.getElementById('vin-form');
const message = document.getElementById('message');
const results = document.getElementById('vehicle-results');
const saveButton = document.getElementById('save-button');
const savedVehicles = document.getElementById('saved-vehicles');

function displayVehicle(vehicle, container) {
    const card = document.createElement('div');
    card.className = 'vehicle-card';

    const details = {
        VIN: vehicle.vin,
        Make: vehicle.make,
        Model: vehicle.model,
        Year: vehicle.year,
        'Body Type': vehicle.body_type,
        Manufacturer: vehicle.manufacturer,
        Engine: vehicle.engine
    };

    for (const [label, value] of Object.entries(details)) {
        const p = document.createElement('p');
        p.textContent = `${label}: ${value || 'Unknown'}`;
        card.appendChild(p);
    }

    container.appendChild(card);
}

form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const vin = document.getElementById('vin').value.trim().toUpperCase();

    results.innerHTML = '';
    saveButton.hidden = true;
    currentVehicle = null;
    message.textContent = 'Searching...';

    try {
        const response = await fetch(`/api/vin/${encodeURIComponent(vin)}`);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }

        currentVehicle = data;
        displayVehicle(data, results);
        saveButton.hidden = false;
        message.textContent = 'Vehicle found!';
    } catch (error) {
        message.textContent = error.message;
    }
});

saveButton.addEventListener('click', async () => {
    if (!currentVehicle) return;

    saveButton.disabled = true;

    try {
        const response = await fetch('/api/vehicles', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(currentVehicle)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }
Swal.fire({
    icon: 'success',
    title: 'Vehicle Saved!',
    text: 'Your vehicle has been successfully saved.'
});
        message.textContent = 'Vehicle saved successfully!';
        saveButton.hidden = true;
        loadSavedVehicles();
    } catch (error) {
        message.textContent = error.message;
    } finally {
        saveButton.disabled = false;
    }
});

async function loadSavedVehicles() {
    try {
        const response = await fetch('/api/vehicles');
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }

        savedVehicles.innerHTML = '';

        if (data.length === 0) {
            savedVehicles.textContent = 'No saved vehicles yet.';
        }

        data.forEach(vehicle => {
            displayVehicle(vehicle, savedVehicles);
        });
        const counts = {};

data.forEach(vehicle => {
    const make = vehicle.make || 'Unknown';
    counts[make] = (counts[make] || 0) + 1;
});

const canvas = document.getElementById('vehicle-chart');
const existingChart = Chart.getChart(canvas);

if (existingChart) {
    existingChart.destroy();
}

new Chart(canvas, {
    type: 'bar',
    data: {
        labels: Object.keys(counts),
        datasets: [{
            label: 'Saved Vehicles by Make',
            data: Object.values(counts),
            backgroundColor: '#2563eb'
        }]
    },
    options: {
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    precision: 0
                }
            }
        }
    }
});
    } catch (error) {
        savedVehicles.textContent = 'Unable to load saved vehicles.';
    }
}

loadSavedVehicles();