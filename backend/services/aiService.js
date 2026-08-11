const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");

const analyzeDocument = async (filePath) => {
  try {
    const formData = new FormData();

    formData.append("file", fs.createReadStream(filePath));

    const response = await axios.post(
      "http://127.0.0.1:8000/analyze",
      formData,
      {
        headers: formData.getHeaders(),
      }
    );

    return response.data;
  } catch (err) {
    console.log(err.message);

    return {
      status: "Error",
      confidence: 0,
      reason: "Python Server Not Running",
    };
  }
};

module.exports = {
  analyzeDocument,
};