const mongoose = require('mongoose');

const gymWorkoutSchema = new mongoose.Schema({
    date: { type: Date, default: Date.now, required: true },
    exercises: [
        {
            name: { type: String, required: true },
            sets: { type: Number, default: 1, min: 1 },
            reps: { type: Number, required: true, min: 1 },
            weightKg: { type: Number, default: 0, min: 0 }
        }
    ],
    notes: { type: String, default: '' }
});

module.exports = mongoose.model('GymWorkout', gymWorkoutSchema);
