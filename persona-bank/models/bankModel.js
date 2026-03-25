// ============================================
// BANK MODEL - DATA MANAGEMENT
// ============================================
// This file handles ALL data operations
// It knows how to: CREATE, READ, UPDATE, DELETE banks
// ============================================

// Our "database" - just an array for now (in-memory storage)
// In real apps, this would be MongoDB, MySQL, etc.
let banks = [];

// FUNCTION 1: GET ALL BANKS
// ============================================
const getAllBanks = () => {
  // Simply return the entire banks array
  return banks;
};
// Example: If banks = [{id: 1, name: "GCB"}]
// This returns: [{id: 1, name: "GCB"}]

// FUNCTION 2: CREATE A NEW BANK
// ============================================
const createBank = (data) => {
  // Create a new bank object
  const newBank = {
    id: banks.length + 1, // Simple ID generator (1, 2, 3, ...)
    name: data.name,
    branch: data.branch,
    location: data.location,
    address: data.address,
    phone: data.phone
  };

  // Add the new bank to our array
  banks.push(newBank);

  // Return the created bank
  return newBank;
};
// Example Usage:
// Input: {name: "GCB", branch: "Accra", location: "Accra", address: "High St", phone: "024..."}
// Output: {id: 1, name: "GCB", branch: "Accra", location: "Accra", address: "High St", phone: "024..."}

// FUNCTION 3: UPDATE ENTIRE BANK (PUT)
// ============================================
const updateBank = (id, data) => {
  // Find the bank with matching ID
  const bank = banks.find((b) => b.id === id);

  // If bank not found, return null
  if (!bank) {
    return null;
  }

  // Update ALL fields (use new value if provided, else keep old)
  // The ?? operator means: use left side if it exists, otherwise use right side
  bank.name = data.name ?? bank.name;
  bank.branch = data.branch ?? bank.branch;
  bank.location = data.location ?? bank.location;
  bank.address = data.address ?? bank.address;
  bank.phone = data.phone ?? bank.phone;

  // Return the updated bank
  return bank;
};
// Example:
// Before: {id: 1, name: "GCB", branch: "Accra", ...}
// Update with: {name: "GCB Updated", branch: "Tema", ...}
// After: {id: 1, name: "GCB Updated", branch: "Tema", ...}

// FUNCTION 4: PARTIALLY UPDATE BANK (PATCH)
// ============================================
const patchBank = (id, data) => {
  // Find the bank
  const bank = banks.find((b) => b.id === id);

  // If not found, return null
  if (!bank) {
    return null;
  }

  // Copy ONLY the fields that were sent
  // Object.assign(target, source) - copies properties from source to target
  Object.assign(bank, data);

  // Return the modified bank
  return bank;
};
// Example:
// Before: {id: 1, name: "GCB", branch: "Accra", phone: "024..."}
// Update with: {phone: "055..."}  // Only phone!
// After: {id: 1, name: "GCB", branch: "Accra", phone: "055..."}

// FUNCTION 5: DELETE A BANK
// ============================================
const deleteBank = (id) => {
  // Find the position of the bank in the array
  const index = banks.findIndex((b) => b.id === id);

  // If not found (index will be -1)
  if (index === -1) {
    return false; // Deletion failed
  }

  // Remove the bank from the array
  // splice(index, 1) means: remove 1 item at position 'index'
  banks.splice(index, 1);

  // Return true to show success
  return true;
};
// Example:
// Before: [{id: 1, name: "GCB"}, {id: 2, name: "Ecobank"}]
// Delete id 1
// After: [{id: 2, name: "Ecobank"}]

// EXPORT ALL FUNCTIONS
// ============================================
// This makes these functions available to other files
module.exports = {
  getAllBanks,
  createBank,
  updateBank,
  patchBank,
  deleteBank
};

// ============================================
// SUMMARY OF WHAT THIS FILE DOES:
// ============================================
// ✅ Stores bank data in an array
// ✅ Provides functions to manage that data
// ✅ Does NOT handle HTTP requests directly
// ✅ Just pure data logic
// ============================================