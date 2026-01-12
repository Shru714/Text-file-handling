const fs = require("fs");

const fileName = "demo.txt";

// Function to CREATE a file
function createFile() {
    fs.writeFile(fileName, "Hello ABCD!\n", (err) => {
        if (err) {
            console.log("Error creating file");
            return;
        }
        console.log("✓ File created successfully!");
        console.log(`File: ${fileName}`);
        console.log("Content: Hello ABCD!");
    });
}

// Function to MODIFY a file (Append data)
function modifyFile() {
    fs.readFile(fileName, "utf8", (err, data) => {
        if (err) {
            console.log("Error reading file. Please create file first using createFile()");
            return;
        }
        console.log("\n--- Current File Content ---");
        console.log(data);

        // Append new data
        fs.appendFile(fileName, "\nThis is appended text.\n", (err) => {
            if (err) {
                console.log("Error modifying file");
                return;
            }
            console.log("\n✓ File modified successfully!");
            console.log("New data appended!");

            // Show updated content
            fs.readFile(fileName, "utf8", (err, updatedData) => {
                if (err) return;
                console.log("\n--- Updated File Content ---");
                console.log(updatedData);
            });
        });
    });
}

// Function to DELETE a file
function deleteFile() {
    fs.unlink(fileName, (err) => {
        if (err) {
            console.log(`Error deleting file. File '${fileName}' may not exist.`);
            return;
        }
        console.log("✓ File deleted successfully!");
        console.log(`File: ${fileName} has been removed.`);
    });
}

// Get command from command line arguments
const command = process.argv[2];

if (command === "create") {
    createFile();
} else if (command === "modify") {
    modifyFile();
} else if (command === "delete") {
    deleteFile();
} else {
    console.log("Available commands:");
    console.log("  node app.js create  - Create a file");
    console.log("  node app.js modify  - Modify/append to the file");
    console.log("  node app.js delete  - Delete the file");
}

// Export functions for module usage
module.exports = {
    createFile,
    modifyFile,
    deleteFile
};
