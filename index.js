const { exec } = require('child_process');
const userInput = req.query.cmd; // Unsanitized user input
exec(userInput, (err, stdout, stderr) => {
  if (err) {
    console.error(`Error: ${err}`);
    return;
  }
  console.log(`Result: ${stdout}`);
});


const apikey = "SECRET_ABC123456789";
const query = "SELECT * FROM users WHERE id = " + userInput;
eval (userInput);
const crypto = require("crypto");
crypto.createHash("md5"). update(password).digest("hex");
const password = "Password!";
const pat = 'ghp_A1bC2dE3fH41J5kT4mN7oP8qR9sT8u';
