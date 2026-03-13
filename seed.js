require('dotenv').config();
const mongoose = require('mongoose');
const Movie = require('./src/models/Movie');
const Theatre = require('./src/models/Theatre');
const Screen = require('./src/models/Screen');
const Show = require('./src/models/Show');

async function seedDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB for seeding...');

        // Clear existing data (optional, but good for a fresh start. We'll skip clearing models in case user added users, just clear movies/theatres etc if empty to avoid duplicates)
        await Movie.deleteMany();
        await Theatre.deleteMany();
        await Screen.deleteMany();
        await Show.deleteMany();

        const movie1 = await Movie.create({
            title: 'Inception',
            description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O., but his tragic past may doom the project and his team to disaster.',
            duration: 148,
            language: 'English',
            genre: 'Sci-Fi/Action',
            releaseDate: new Date('2010-07-16')
        });

        const movie2 = await Movie.create({
            title: 'The Dark Knight',
            description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
            duration: 152,
            language: 'English',
            genre: 'Action/Crime',
            releaseDate: new Date('2008-07-18')
        });

        const movie3 = await Movie.create({
            title: 'Interstellar',
            description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
            duration: 169,
            language: 'English',
            genre: 'Sci-Fi/Drama',
            releaseDate: new Date('2014-11-07')
        });

        const theatre1 = await Theatre.create({
            name: 'PVR IMAX',
            location: 'City Mall, Downtown'
        });

        const theatre2 = await Theatre.create({
            name: 'Cinepolis',
            location: 'South Avenue Shopping Centre'
        });

        const screen1 = await Screen.create({
            theatre: theatre1._id,
            name: 'IMAX Screen 1',
            totalSeats: 100
        });

        const screen2 = await Screen.create({
            theatre: theatre2._id,
            name: 'Standard Screen A',
            totalSeats: 60
        });

        // Create Shows
        const now = new Date();

        // Show for tomorrow evening
        let tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(19, 0, 0, 0);

        // Show for the day after tomorrow afternoon
        let nextDay = new Date();
        nextDay.setDate(nextDay.getDate() + 2);
        nextDay.setHours(14, 30, 0, 0);

        await Show.create({
            movie: movie1._id,
            theatre: theatre1._id,
            screen: screen1._id,
            showTime: tomorrow,
            price: 350
        });

        await Show.create({
            movie: movie2._id,
            theatre: theatre1._id,
            screen: screen1._id,
            showTime: nextDay,
            price: 300
        });

        await Show.create({
            movie: movie3._id,
            theatre: theatre2._id,
            screen: screen2._id,
            showTime: tomorrow,
            price: 250
        });

        console.log('Database Seeded Successfully!');
        process.exit();
    } catch (err) {
        console.error('Error seeding DB:', err);
        process.exit(1);
    }
}

seedDB();
