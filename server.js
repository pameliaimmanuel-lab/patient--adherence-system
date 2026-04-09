const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let patients = [];

// Add patient
app.post('/addPatient', (req, res) => {
    const patient = {
        id: Date.now(),
        name: req.body.name,
        medsTaken: 0,
        medsMissed: 0,
        adherenceScore: 100
    };
    patients.push(patient);
    res.json(patient);
});

// Update medication status
app.post('/updateMed', (req, res) => {
    const { id, status } = req.body;

    let patient = patients.find(p => p.id === id);

    if (!patient) return res.status(404).send("Patient not found");

    if (status === "taken") {
        patient.medsTaken++;
    } else {
        patient.medsMissed++;
        patient.adherenceScore -= 10;
    }

    // Intervention logic
    let alert = null;

    if (patient.medsMissed >= 2) {
        alert = "Reminder: You are missing doses!";
    }

    if (patient.medsMissed >= 3) {
        alert = "High Risk! Doctor notified.";
    }

    res.json({ patient, alert });
});

// Get all patients
app.get('/patients', (req, res) => {
    res.json(patients);
});

app.listen(5000, () => console.log("Server running on port 5000"));