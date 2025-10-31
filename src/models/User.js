const mongoose = require("mongoose");

const ExerciseSchema = new mongoose.Schema({
  description: {
    type: String,
    required: true,
  },
  duration: {
    type: Number,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
  },
  log: [ExerciseSchema],
});

// Virtual para contar ejercicios
UserSchema.virtual("count").get(function () {
  // log may be undefined if not selected in the query
  return this.log ? this.log.length : 0;
});

// Transformar el documento antes de enviarlo como JSON
UserSchema.set("toJSON", {
  virtuals: true,
  transform: function (doc, ret) {
    // Formatear los ejercicios según el formato requerido por FCC
    if (ret.log) {
      ret.log = ret.log.map((exercise) => ({
        description: exercise.description,
        duration: exercise.duration,
        date: exercise.date.toDateString(),
      }));
    }
    return ret;
  },
});

module.exports = mongoose.model("User", UserSchema);
