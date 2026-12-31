const mongoose = require('mongoose');

const caliWorkoutSchema = new mongoose.Schema({
    date: { type: Date, default: Date.now, required: true },
    pushups: { type: Number, default: 0, min: 0 },
    dips: { type: Number, default: 0, min: 0 },
    pullups: { type: Number, default: 0, min: 0 },
    squats: { type: Number, default: 0, min: 0 },
    runningKm: { type: Number, default: 0, min: 0 },
    notes: { type: String, default: '' }
});

module.exports = mongoose.model('CaliWorkout', caliWorkoutSchema);




