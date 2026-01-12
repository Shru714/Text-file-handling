const fs = require("fs");

// File name
const fileName = "demo.txt";

// Write data to file (Create file)
fs.writeFile(fileName, "Hello Node.js!\n", (err) => {
    if (err) {
        console.log("Error writing file");
        return;
    }
    console.log("File created and data written");

    // Read file
    fs.readFile(fileName, "utf8", (err, data) => {
        if (err) {
            console.log("Error reading file");
            return;
        }
        console.log("\nFile Content:");
        console.log(data);

        // Append data
        fs.appendFile(fileName, "This is appended text.", (err) => {
            if (err) {
                console.log("Error appending file");
                return;
            }
            console.log("\nData appended successfully!");
        });
    });
});
