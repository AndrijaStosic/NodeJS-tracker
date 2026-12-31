const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const methodOverride = require('method-override');
const CaliWorkout = require('./models/caliWorkout');
const GymWorkout = require('./models/gymWorkout');




const app = express();



mongoose.connect('mongodb://127.0.0.1:27017/workoutTracker')
    .then(() => console.log('Povezano sa MongoDB!'))
    .catch(err => console.log('Greška pri povezivanju:', err));



app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));



app.use(express.urlencoded({ extended: true })); 
app.use(methodOverride('_method'));             
app.use(express.static(path.join(__dirname, 'public'))); 



app.get('/', async (req, res) => {
    const caliWorkouts = await CaliWorkout.find({}).sort({ date: -1 });
    const gymWorkouts = await GymWorkout.find({}).sort({ date: -1 });


    const caliCount = caliWorkouts.length;
    const totalPushups = caliWorkouts.reduce((sum, w) => sum + w.pushups, 0);
    const totalDips = caliWorkouts.reduce((sum, w) => sum + w.dips, 0);
    const totalPullups = caliWorkouts.reduce((sum, w) => sum + w.pullups, 0);
    const totalSquats = caliWorkouts.reduce((sum, w) => sum + w.squats, 0);

    const stats = {
        totalWorkouts: caliCount + gymWorkouts.length,
        caliCount,
        gymCount: gymWorkouts.length,
        totalPushups,
        totalDips,
        totalPullups,
        totalSquats,
        avgPushups: caliCount ? Math.round(totalPushups / caliCount) : 0,
        avgDips: caliCount ? Math.round(totalDips / caliCount) : 0,
        avgPullups: caliCount ? Math.round(totalPullups / caliCount) : 0,
        avgSquats: caliCount ? Math.round(totalSquats / caliCount) : 0
    };

    res.render('index', { caliWorkouts, gymWorkouts, stats });
});

app.get('/new', (req, res) => {
    res.render('new');
});


app.post('/workouts', async (req, res) => {
    const { type, date, notes } = req.body;


    if (type === 'calisthenics') {
        const { pushups, dips, pullups, squats, runningKm } = req.body;
        await CaliWorkout.create({
            date: date || undefined,
            pushups: Number(pushups) || 0,
            dips: Number(dips) || 0,
            pullups: Number(pullups) || 0,
            squats: Number(squats) || 0,
            runningKm: Number(runningKm) || 0,
            notes



        });





    } else if (type === 'gym') {


        const { exerciseName, sets, reps, weightKg } = req.body;
        await GymWorkout.create({
            date: date || undefined,
            exercises: [{
                name: exerciseName || 'Vežba',
                sets: Number(sets) || 1,
                reps: Number(reps) || 1,
                weightKg: Number(weightKg) || 0
            }],
            notes


        });


    }

    res.redirect('/');
});


app.delete('/cali/:id', async (req, res) => {
    await CaliWorkout.findByIdAndDelete(req.params.id);
    res.redirect('/');
});





app.delete('/gym/:id', async (req, res) => {
    await GymWorkout.findByIdAndDelete(req.params.id);
    res.redirect('/');
});

app.listen(3000, () => {
    console.log('uslo');
});