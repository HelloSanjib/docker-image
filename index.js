const express = require('express');
const app = express();

//Creating an API
app.get("/", (req, res) => {
    res.json(
        [
            {
                id: 1,
                empName: "Sanjib",
                empSalary: 70000
            },
            {
                id: 2,
                empName: "Ali",
                empSalary: 60000
            },
            {
                id: 3,
                empName: "Tyson",
                empSalary: 50000
            }
        ]
    )
})

app.listen(4000, () => {
    console.log("App is running on port no 4000.");

})