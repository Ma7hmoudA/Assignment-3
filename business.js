const p = require("./persistence");

/**
 * Get all employees
 * @returns {Promise<Array>}
 */
async function getEmployees() {
  return await p.getEmployees();
}

/**
 * Get employee by ID
 * @param {string} id
 * @returns {Promise<Object|null>}
 */
async function getEmployeeById(id) {
  return await p.getEmployeeById(id);
}

/**
 * Update employee
 * @param {string} id
 * @param {string} name
 * @param {string} phone
 * @returns {Promise<boolean>}
 */
async function getEmployeeDetails(id) {
  const employee = await p.getEmployeeById(id);

  if (!employee) {
    return { employee: null, shifts: [] };
  }

  const shifts = await p.getEmployeeShifts(id);

  for (let i = 0; i < shifts.length; i++) {
    const hour = Number(shifts[i].startTime.substring(0, 2));
    if (hour < 12) {
      shifts[i].morning = true;
    }
  }

  return { employee, shifts };
}

/**
 * Update employee with validation
 */
async function updateEmployee(id, name, phone) {
  if (!name) return false;

  const regex = /^\d{4}-\d{4}$/;
  if (!regex.test(phone)) return false;

  await p.updateEmployee(id, name, phone);
  return true;
}

module.exports = {
  getEmployees,
  getEmployeeById,
  getEmployeeDetails,
  updateEmployee
};