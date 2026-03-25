// ============================================
// BANK ROUTES - URL TRAFFIC CONTROLLER
// ============================================
// This file connects URLs + HTTP Methods to Controllers
// It's like a receptionist directing people to the right office
// ============================================

// Import Express and create a router
const express = require("express");
const router = express.Router(); // Router handles routes for /banks

// Import all controller functions
const {
  getBanksController,
  createBankController,
  updateBankController,
  patchBankController,
  deleteBankController,
  optionsBankController
} = require("../controllers/bankController");

// ============================================
// ROUTE DEFINITIONS
// ============================================

// ROUTE 1: GET /banks → Fetch all banks
router.get("/", getBanksController);
// When: GET http://localhost:3000/banks
// Then: Run getBanksController
// Returns: Array of all banks

// ROUTE 2: POST /banks → Create a new bank
router.post("/", createBankController);
// When: POST http://localhost:3000/banks (with JSON body)
// Then: Run createBankController
// Returns: The newly created bank

// ROUTE 3: PUT /banks/:id → Fully update a bank
router.put("/:id", updateBankController);
// When: PUT http://localhost:3000/banks/1
// Then: Run updateBankController with id=1
// Returns: The updated bank
// Note: :id is a parameter that can be any number

// ROUTE 4: PATCH /banks/:id → Partially update a bank
router.patch("/:id", patchBankController);
// When: PATCH http://localhost:3000/banks/1
// Then: Run patchBankController with id=1
// Returns: The partially updated bank

// ROUTE 5: DELETE /banks/:id → Remove a bank
router.delete("/:id", deleteBankController);
// When: DELETE http://localhost:3000/banks/1
// Then: Run deleteBankController with id=1
// Returns: Success message

// ROUTE 6: OPTIONS /banks → Show allowed methods
router.options("/", optionsBankController);
// When: OPTIONS http://localhost:3000/banks
// Then: Run optionsBankController
// Returns: Allowed methods in header

// ROUTE 7: OPTIONS /banks/:id → Show allowed methods for specific bank
router.options("/:id", optionsBankController);
// When: OPTIONS http://localhost:3000/banks/1
// Then: Run optionsBankController
// Returns: Allowed methods in header

// ============================================
// EXPORT THE ROUTER
// ============================================
module.exports = router;

// ============================================
// UNDERSTANDING THE FLOW:
// ============================================
// 1. Client sends: GET http://localhost:3000/banks
// 2. Server receives it
// 3. Express checks: "URL is /banks, method is GET"
// 4. Router matches: router.get("/", ...)
// 5. Router calls: getBanksController
// 6. Controller processes and sends response
// ============================================

// ============================================
// URL PARAMETER EXPLANATION:
// ============================================
// When we write: router.get("/:id", ...)
// The :id is a PLACEHOLDER
//
// Examples:
// /banks/1   → id = 1
// /banks/5   → id = 5
// /banks/99  → id = 99
//
// We access it in controller: req.params.id
// ============================================