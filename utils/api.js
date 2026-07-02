const axios = require("axios");

const BASE_URL ="http://4.224.186.213/evaluation-service";

async function getTasks(depotId) {
    const response = await axios.get(
        `${BASE_URL}/tasks?depotId=${depotId}`
    );

    return response.data;
}

module.exports = {
    getTasks
};