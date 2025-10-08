import axios from "axios";

const API = "http://localhost:3000";
export const fetchDataFromApi = async (url, params) => {
  try {
    const { data } = await axios.get("http://localhost:3000" +url);
    return data;
  } catch (error) {
    console.error("API Error:", error);
    return error;
  }
};


export const addSubCategory = async (subCatData) => {
  try {
    const res = await axios.post(API, subCatData, {
      headers: { "Content-Type": "application/json" }
    });
    return res.data;
  } catch (error) {
    console.error("❌ Error adding SubCategory:", error);
    throw error;
  }
};
export const postData = async (category) => {
  try {
    const res = await axios.post(`${API}/api/categories/create`, category);
    return res.data;
  
  } catch (err) {
    console.error(err);
  }
};



export const editData = async (url, updatedData) => {
  const { res } = await axios.put(`http://localhost:3000${url}`, updatedData)
  return res;
}

export const deleteData =  async (url) => {
  const { res } = await axios.delete(`http://localhost:3000${url}`)
  return res;
}

// ✅ POST Product
export const postProduct = async (product) => {
  try {
    const res = await axios.post(`${API}/api/products/create`, product);
    return res.data;
  } catch (err) {
    console.error("POST Product Error:", err.response?.data || err.message);
    return err.response?.data;
  }
};

// import axios from "axios";

// const API = "http://localhost:3000";   // 🔑 Backend Address

// // ------------------- ✅ Generic API helper ------------------- //

// export const fetchDataFromApi = async (url, params = {}) => {
//   try {
//     const { data } = await axios.get(`${API}${url}`, { params });
//     return data;
//   } catch (error) {
//     console.error("❌ API GET Error:", error.response?.data || error.message);
//     throw error;
//   }
// };

// export const postData = async (url, payload) => {
//   try {
//     const { data } = await axios.post(`${API}${url}`, payload);
//     return data;
//   } catch (error) {
//     console.error("❌ API POST Error:", error.response?.data || error.message);
//     throw error;
//   }
// };

// export const editData = async (url, updatedData) => {
//   try {
//     const { data } = await axios.put(`${API}${url}`, updatedData);
//     return data;
//   } catch (error) {
//     console.error("❌ API PUT Error:", error.response?.data || error.message);
//     throw error;
//   }
// };

// export const deleteData = async (url) => {
//   try {
//     const { data } = await axios.delete(`${API}${url}`);
//     return data;
//   } catch (error) {
//     console.error("❌ API DELETE Error:", error.response?.data || error.message);
//     throw error;
//   }
// };

// // ------------------- ✅ Category APIs ------------------- //

// export const createCategory = async (category) => {
//   return postData("/api/categories/create", category);
// };

// // ------------------- ✅ SubCategory APIs ------------------- //

// export const addSubCategory = async (subCatData) => {
//   try {
//     const { data } = await axios.post(`${API}/api/subCat`, subCatData, {
//       headers: { "Content-Type": "application/json" },
//     });
//     return data;
//   } catch (error) {
//     console.error("❌ Error adding SubCategory:", error.response?.data || error.message);
//     throw error;
//   }
// };

// export const getSubCategories = async () => {
//   return fetchDataFromApi("/api/subCat");
// };

// // ------------------- ✅ Product APIs ------------------- //

// export const postProduct = async (product) => {
//   try {
//     const { data } = await axios.post(`${API}/api/products/create`, product);
//     return data;
//   } catch (error) {
//     console.error("❌ POST Product Error:", error.response?.data || error.message);
//     throw error;
//   }
// };