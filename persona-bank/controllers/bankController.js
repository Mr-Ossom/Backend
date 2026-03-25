// ============================================
// BANK CONTROLLER - REQUEST HANDLERS
// ============================================
// This file receives HTTP requests and decides what to do
// It's the middleman between ROUTES and MODEL
// ============================================

// Import the model so we can use its functions
const bankModel = require("../models/bankModel");

// CONTROLLER 1: GET ALL BANKS
// ============================================
const getBanksController = (req, res) => {
  // Call the model function to get all banks
  const banks = bankModel.getAllBanks();

  // Send the banks as JSON response
  res.json(banks);
};
// What happens:
// 1. Request comes: GET /banks
// 2. This function runs
// 3. Asks model for all banks
// 4. Sends response: [{bank1}, {bank2}, ...]

// CONTROLLER 2: CREATE NEW BANK
// ============================================
const createBankController = (req, res) => {
  // req.body contains the data sent from client
  // Example: {name: "GCB", branch: "Accra", ...}

  // Ask model to create the bank
  const bank = bankModel.createBank(req.body);

  // Send response with status 201 (Created)
  res.status(201).json(bank);
};
// What happens:
// 1. Request comes: POST /banks with JSON body
// 2. This function runs
// 3. Passes data to model
// 4. Model creates bank
// 5. Sends response: {id: 1, name: "GCB", ...}

// CONTROLLER 3: FULLY UPDATE BANK (PUT)
// ============================================
const updateBankController = (req, res) => {
  // Get ID from URL parameter
  // Example: PUT /banks/1 → id = 1
  const id = parseInt(req.params.id); // Convert string to number

  // Ask model to update the bank
  const updatedBank = bankModel.updateBank(id, req.body);

  // If bank not found, model returns null
  if (!updatedBank) {
    return res.status(404).json({ message: "Bank not found" });
  }

  // Send the updated bank
  res.json(updatedBank);
};
// What happens:
// 1. Request comes: PUT /banks/1 with new data
// 2. Extract ID from URL (1)
// 3. Ask model to update bank 1
// 4. If found: send updated bank
// 5. If not found: send 404 error

// CONTROLLER 4: PARTIALLY UPDATE BANK (PATCH)
// ============================================
const patchBankController = (req, res) => {
  // Get ID from URL
  const id = parseInt(req.params.id);

  // Ask model to partially update
  const patchedBank = bankModel.patchBank(id, req.body);

  // If not found
  if (!patchedBank) {
    return res.status(404).json({ message: "Bank not found" });
  }

  // Send the partially updated bank
  res.json(patchedBank);
};
// What happens:
// 1. Request comes: PATCH /banks/1 with {phone: "055..."}
// 2. Extract ID (1)
// 3. Update only the phone field
// 4. Send back the bank with new phone

// CONTROLLER 5: DELETE BANK
// ============================================
const deleteBankController = (req, res) => {
  // Get ID from URL
  const id = parseInt(req.params.id);

  // Ask model to delete
  const deleted = bankModel.deleteBank(id);

  // If delete failed (bank not found)
  if (!deleted) {
    return res.status(404).json({ message: "Bank not found" });
  }

  // Send success message
  res.json({ message: "Bank deleted successfully" });
};
// What happens:
// 1. Request comes: DELETE /banks/1
// 2. Extract ID (1)
// 3. Ask model to delete bank 1
// 4. If successful: send success message
// 5. If failed: send 404 error

// CONTROLLER 6: OPTIONS (Show Allowed Methods)
// ============================================
const optionsBankController = (req, res) => {
  // Set the allowed methods in response header
  res.set("Allow", "GET, POST, PUT, PATCH, DELETE, OPTIONS");

  // Send empty response with status 204 (No Content)
  res.sendStatus(204);
};
// What happens:
// 1. Browser sends: OPTIONS /banks (usually automatic)
// 2. We tell browser: "These methods are allowed"
// 3. Browser now knows it can use GET, POST, etc.

// EXPORT ALL CONTROLLERS
// ============================================
module.exports = {
  getBanksController,
  createBankController,
  updateBankController,
  patchBankController,
  deleteBankController,
  optionsBankController
};

// ============================================
// SUMMARY - WHAT CONTROLLERS DO:
// ============================================
// ✅ Receive HTTP requests (req, res)
// ✅ Extract data from request (req.body, req.params)
// ✅ Call model functions to work with data
// ✅ Send HTTP responses (res.json, res.status)
// ✅ Handle errors (404, 400, etc.)
// ============================================