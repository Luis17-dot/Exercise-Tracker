const User = require("./models/User");

async function createUser(username) {
  const user = new User({ username });
  await user.save();
  return { username: user.username, _id: user._id.toString() };
}

async function getUsers() {
  const users = await User.find({}, "username _id");
  // Return plain objects with _id as string to match expected JSON shape
  return users.map((u) => ({ username: u.username, _id: u._id.toString() }));
}

async function addExerciseToUser(_id, { description, duration, date }) {
  const user = await User.findById(_id);
  if (!user) return null;

  user.log.push({
    description: String(description),
    duration: Number(duration),
    date: date ? new Date(date) : new Date(),
  });

  await user.save();

  const exercise = user.log[user.log.length - 1];
  return {
    username: user.username,
    description: exercise.description,
    duration: exercise.duration,
    date: exercise.date.toDateString(),
    _id: user._id,
  };
}

async function getUserLogs(_id, { from, to, limit }) {
  const user = await User.findById(_id);
  if (!user) return null;

  let query = [...user.log];

  if (from) {
    const fromDate = new Date(from);
    query = query.filter((ex) => ex.date >= fromDate);
  }

  if (to) {
    const toDate = new Date(to);
    query = query.filter((ex) => ex.date <= toDate);
  }

  if (limit) {
    const limitNum = parseInt(limit);
    if (!isNaN(limitNum)) {
      query = query.slice(0, limitNum);
    }
  }

  return {
    username: user.username,
    count: query.length,
    _id: user._id,
    log: query.map((ex) => ({
      description: ex.description,
      duration: ex.duration,
      date: ex.date.toDateString(),
    })),
  };
}

module.exports = {
  createUser,
  getUsers,
  addExerciseToUser,
  getUserLogs,
};
