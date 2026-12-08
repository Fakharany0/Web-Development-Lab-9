const mongoose = require("mongoose");

const Courses = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
    },
    instructor: {
        type: String,
        required: true
    },
    price: {
        type: Number,
    },
    category: {
        type: String,
    },
    enrolledStudents: {
        type: Number,
        default: 0
    }
});

module.exports = mongoose.model("Course", Courses);