const mongoose = require("mongoose");

const entitySchema = new mongoose.Schema({
    entityName: {
        type: String,
        required: true
    },
    industry: {
        type: String,
        enum: ["Manufacturing", "Energy", "Agriculture", "IT"],
        required: true
    },
    description: {
        type: String
    }
}, { timestamps: true });

module.exports = mongoose.model("Entity", entitySchema);
