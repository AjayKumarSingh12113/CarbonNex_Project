const express = require("express");
const router = express.Router();

router.get("/calculator", (req, res) => {
    res.render("adminDashboard/adminD", {
        page: "calculator",
        result: null
    });
});

router.post("/calculator", (req, res) => {
    const { a, b, operator } = req.body;

    let result;

    const nums1 = Number(a);
    const nums2 = Number(b);

    if (operator === "*") {
        result = nums1 + nums2;           // MUlti → Addition
    } else if (operator === "-") {
        result = nums1 * nums2;           // MINUS → Multiplication
    }

    // res.render("calculator", { result });
    res.render("adminDashboard/adminD", {
        page: "calculator",
        result
    });
});


module.exports = router;