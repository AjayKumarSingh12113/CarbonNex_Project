const express = require("express");
const router = express.Router();
const Entity = require("../models/Entity");

router.get("/entity", (req, res) => {
    res.render("adminDashboard/adminD", {
        page: "entity"
    });
});

router.post("/user/entity", async (req, res) => {
    try {
        const { entityName, industry, description } = req.body;

        const entity = new Entity({
            entityName,
            industry,
            description
        });

        await entity.save();
        res.send("Entity data submitted successfully!");
        // res.render("success"); // success.ejs
    } catch (err) {
        console.error(err);
        
    }
});


router.get("/show1", async (req, res) => {
    try {
        const entity = await Entity.findOne({ entityName: "raja" });

        if (!entity) {
            return res.send("Entity not found");
        }

        res.render("entitydataonboarding/show.ejs", { entity });
    } catch (err) {
        console.log(err);
        res.status(500).send("Server Error");
    }
});


module.exports = router;
