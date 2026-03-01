const { MongoClient } = require("mongodb");

const url = process.env.MONGO_URL;
const client = new MongoClient(url);

let db;


/**
 * Connect to MongoDB
 * @returns {Promise<Object>}
 */
async function connect() {
  if (!db) {
    await client.connect();
    db = client.db("infs3201_winter2026");
  }
  return db;
}

/**
 * Get all employees
 * @returns {Promise<Array>}
 */
async function getEmployees() {
  const database = await connect();
  return await database.collection("employees").find().toArray();
}

/**
 * Get one employee
 * @param {string} id
 * @returns {Promise<Object|null>}
 */
async function getEmployeeById(id) {
  const database = await connect();
  return await database.collection("employees").findOne({ employeeId: id });
}

/**
 * Update one employee
 * @param {string} id
 * @param {string} name
 * @param {string} phone
 * @returns {Promise<void>}
 */
async function updateEmployee(id, name, phone) {
  const database = await connect();
  await database.collection("employees").updateOne(
    { employeeId: id },
    { $set: { name: name, phone: phone } }
  );
}

/**
 * Get employee shifts
 * @param {string} id
 * @returns {Promise<Array>}
 */
async function getEmployeeShifts(id) {
  const database = await connect();

  const assignments = await database
    .collection("assignments")
    .find({ employeeId: id })
    .toArray();

  const shifts = [];

  for (let i = 0; i < assignments.length; i++) {
    const shift = await database
      .collection("shifts")
      .findOne({ shiftId: assignments[i].shiftId });

    if (shift) {
      shifts.push(shift);
    }
  }

  shifts.sort(function (a, b) {
    if (a.date < b.date) return -1;
    if (a.date > b.date) return 1;
    if (a.startTime < b.startTime) return -1;
    if (a.startTime > b.startTime) return 1;
    return 0;
  });

  return shifts;
}

module.exports = {
  getEmployees,
  getEmployeeById,
  updateEmployee,
  getEmployeeShifts
};