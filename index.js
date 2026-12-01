
const mongoose = require("mongoose");
require("dotenv").config();

// Connect to MongoDB Atlas. Mongoose 6 enables the modern parser and topology
// engine by default, so the old options are no longer needed.
if (!process.env.MONGO_URI) {
  console.error("Missing MONGO_URI. Add your MongoDB connection string to .env.");
  process.exit(1);
}

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB."))
  .catch((error) => {
    console.error(
      "Could not connect to MongoDB. Check your .env connection string and Atlas network access list."
    );
    console.error(error.message);
    process.exit(1);
  });

// Create the Person schema
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: Number,
  favoriteFoods: [String]
});

// Create the Person model
const Person = mongoose.model("Person", personSchema);

// Create and save one person
const createAndSavePerson = (done) => {
  const person = new Person({
    name: "John",
    age: 25,
    favoriteFoods: ["pizza", "rice"]
  });

  person.save((err, data) => {
    done(err, data);
  });
};

// Create many people
const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, (err, data) => {
    done(err, data);
  });
};

// Find people by name
const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, (err, data) => {
    done(err, data);
  });
};

// Find one person by favorite food
const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, (err, data) => {
    done(err, data);
  });
};

// Find a person by ID
const findPersonById = (personId, done) => {
  Person.findById(personId, (err, data) => {
    done(err, data);
  });
};

// Add hamburger to favorite foods and save
const findEditThenSave = (personId, done) => {
  Person.findById(personId, (err, person) => {
    if (err) return done(err);
    if (!person) return done(null, null);

    person.favoriteFoods.push("hamburger");

    person.save((err, updatedPerson) => {
      done(err, updatedPerson);
    });
  });
};

// Find a person by name and update age
const findAndUpdate = (personName, done) => {
  Person.findOneAndUpdate(
    { name: personName },
    { age: 20 },
    { new: true },
    (err, updatedPerson) => {
      done(err, updatedPerson);
    }
  );
};

// Delete one person by ID
const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, (err, data) => {
    done(err, data);
  });
};

// Delete all people named Mary
const removeManyPeople = (done) => {
  Person.remove({ name: "Mary" }, (err, result) => {
    done(err, result);
  });
};

// Find people who like burritos
// Sort by name, limit to 2, and hide age
const queryChain = (done) => {
  Person.find({ favoriteFoods: "burritos" })
    .sort({ name: 1 })
    .limit(2)
    .select("-age")
    .exec((err, data) => {
      done(err, data);
    });
};

// Export the Person model and functions
module.exports = {
  Person,
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain
};
