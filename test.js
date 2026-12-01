const { findEditThenSave } = require("./index");

const personId = "PASTE_PERSON_ID_HERE";

findEditThenSave(personId, (err, data) => {
  if (err) return console.log(err);
  console.log("Updated person:", data);
});