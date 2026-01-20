import api from "./api";

/**
 * Fetch all cases
 */
/**
 * Helper to load all cases (from localStorage or fallback JSON)
 */
export const getCases = async () => {
  try {
    let stored = localStorage.getItem('cases');
    if (stored) {
      return JSON.parse(stored);
    }

    // Fallback to initial JSON file
    const response = await api.get('/cases.json');
    localStorage.setItem('cases', JSON.stringify(response.data));
    return response.data;
  } catch (err) {
    console.error('Error fetching cases:', err);
    return [];
  }
};

/**
 * Get specific case by ID
 */
export const getCaseById = async (id) => {
  try {
    const cases = await getCases();
    const found = cases.find(c => c.id == id); // allow both string and number match
    console.log('[CaseService] Looking for case ID:', id, 'Found:', found);
    return found || null;
  } catch (err) {
    console.error('Error fetching case by ID:', err);
    return null;
  }
};

/**
 * Update a case’s status (simulated)
 */
export const updateCaseStatus = async (id, newStatus) => {
  try {
    console.log(`🛠 Updating case ${id} → ${newStatus}`);
    const cases = await getCases();
    const updated = cases.map(c =>
      c.id == id ? { ...c, status: newStatus } : c
    );
    localStorage.setItem('cases', JSON.stringify(updated));
    await new Promise(res => setTimeout(res, 300));
    return { success: true };
  } catch (err) {
    console.error('Error updating case:', err);
    return { success: false };
  }
};
/**
 * Simulated POST (no real network)
 */
export const addNewCase = async (newCase) => {
  try {
    console.log("🛠 [Mock POST] Adding new case:", newCase);

    const cases = await getCases();
    const newEntry = {
      id: Date.now(),
      ...newCase,
      status: "Pending",
    };

    const updated = [...cases, newEntry];
    localStorage.setItem("cases", JSON.stringify(updated));

    // Simulate network delay
    await new Promise((res) => setTimeout(res, 400));

    return { success: true, data: newEntry };
  } catch (err) {
    console.error("Error adding new case:", err);
    return { success: false };
  }
};

/**
 * Alias for addNewCase
 */
export const createCase = async (formData) => {
  return addNewCase(formData);
};

/**
 * Clear local mock DB
 */
export const resetMockDB = () => {
  localStorage.removeItem("cases");
  console.warn("🧹 Local mock case data cleared.");
};















































































// import api from "./api";

// /**
//  * ✅ getCases
//  * - Loads cases from localStorage (if present)
//  * - Otherwise fetches from /mock/cases.json (first load)
//  * - Saves them to localStorage for persistence
//  */
// export const getCases = async () => {
//   try {
//     const stored = localStorage.getItem("cases");
//     if (stored) return JSON.parse(stored);

//     const response = await api.get("/cases.json");
//     localStorage.setItem("cases", JSON.stringify(response.data));
//     return response.data;
//   } catch (err) {
//     console.error("Error fetching cases:", err);
//     return [];
//   }
// };

// /**
//  * ✅ getCaseById
//  * - Returns a single case object by its numeric ID
//  */
// export const getCaseById = async (id) => {
//   try {
//     const cases = await getCases();
//     return cases.find((c) => c.id === Number(id));
//   } catch (error) {
//     console.error("Error fetching case by ID:", error);
//     return null;
//   }
// };

// /**
//  * ✅ updateCaseStatus
//  * - Simulates PATCH /cases/:id
//  * - Updates case status in localStorage
//  */
// export const updateCaseStatus = async (id, newStatus) => {
//   try {
//     console.log(`📡 [Mock PATCH] Updating case ${id} → ${newStatus}`);

//     const cases = await getCases();
//     const updated = cases.map((c) =>
//       c.id === Number(id) ? { ...c, status: newStatus } : c
//     );

//     localStorage.setItem("cases", JSON.stringify(updated));

//     // Simulate API delay
//     await api.patch(`/cases/${id}`, { status: newStatus });

//     return { success: true };
//   } catch (err) {
//     console.error("Error updating case:", err);
//     return { success: false };
//   }
// };

// /**
//  * ✅ addNewCase
//  * - Simulates POST /cases
//  * - Adds new case to localStorage + API mock
//  */
// export const addNewCase = async (newCase) => {
//   try {
//     console.log("📡 [Mock POST] Adding new case:", newCase);

//     const cases = await getCases();

//     const newEntry = {
//       id: Date.now(), // generate unique ID
//       ...newCase,
//       status: "Pending",
//     };

//     const updated = [...cases, newEntry];
//     localStorage.setItem("cases", JSON.stringify(updated));

//     // Simulate POST API
//     await api.post("/cases", newEntry);

//     return { success: true, data: newEntry };
//   } catch (err) {
//     console.error("Error adding new case:", err);
//     return { success: false };
//   }
// };

// /**
//  * ✅ createCase
//  * - Alias for addNewCase (for compatibility)
//  * - Can be used by Intake Form
//  */
// export const createCase = async (formData) => {
//   return addNewCase(formData);
// };

// /**
//  * 🧹 resetMockDB
//  * - Optional helper to clear stored mock data
//  */
// export const resetMockDB = () => {
//   localStorage.removeItem("cases");
//   console.warn("🧹 Local mock case data cleared.");
// };




// import axios from "axios";

// // Load from localStorage or from static mock JSON file
// export const getCases = async () => {
//   try {
//     const stored = localStorage.getItem("cases");
//     if (stored) {
//       return JSON.parse(stored);
//     }

//     // First-time load from mock file
//     const response = await axios.get("/mock/cases.json");
//     localStorage.setItem("cases", JSON.stringify(response.data));
//     return response.data;
//   } catch (err) {
//     console.error("Error fetching cases:", err);
//     return [];
//   }
// };

// // Get specific case by ID
// export const getCaseById = async (id) => {
//   try {
//     const cases = await getCases();
//     return cases.find((c) => c.id === Number(id));
//   } catch (error) {
//     console.error("Error fetching case:", error);
//     return null;
//   }
// };

// // Update case status (simulated PATCH)
// export const updateCaseStatus = async (id, status) => {
//   try {
//     const cases = await getCases();
//     const updated = cases.map((c) =>
//       c.id === Number(id) ? { ...c, status } : c
//     );

//     localStorage.setItem("cases", JSON.stringify(updated));

//     console.log(`✅ Case ${id} updated → ${status}`);
//     return { success: true };
//   } catch (err) {
//     console.error("Error updating case:", err);
//     return { success: false };
//   }
// };

// // Add new case (simulated POST)
// export const addNewCase = async (newCase) => {
//   try {
//     const cases = await getCases();

//     const newEntry = {
//       id: Date.now(), // unique ID based on timestamp
//       ...newCase,
//       status: "Pending",
//     };

//     const updatedCases = [...cases, newEntry];
//     localStorage.setItem("cases", JSON.stringify(updatedCases));

//     console.log("✅ New case added:", newEntry);
//     return { success: true, data: newEntry };
//   } catch (err) {
//     console.error("Error adding new case:", err);
//     return { success: false };
//   }
// };

// // Legacy createCase for compatibility
// export async function createCase(formData) {
//   return addNewCase(formData);
// }
