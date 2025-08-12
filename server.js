import http from "node:http";
import { parse } from "node:url";
import { getDataFromDB } from "./database/db.js";
import { sendResponse } from "./utils/sendResponse.js";
import { getDataByPathParams } from "./utils/getDataByPathParams.js";
import { getDataByQueryParams } from "./utils/getDataByQueryParams.js";

const PORT = 3000;

const server = http.createServer(async (req, res) => {
    const destinations = await getDataFromDB();

    const urlObj = parse(req.url, true);
    const queryObj = urlObj.query;

    if (urlObj.pathname === "/api" && req.method === "GET") {
        let filterDestinations = getDataByQueryParams(destinations, queryObj);
        sendResponse(res, 200, filterDestinations);
    } else if (req.url.startsWith("/api/continent") && req.method === "GET") {
        const continent = req.url.split("/").pop();
        const filterDestinations = getDataByPathParams(
            destinations,
            "continent",
            continent
        );
        sendResponse(res, 200, filterDestinations);
    } else if (req.url.startsWith("/api/country") && req.method === "GET") {
        const country = req.url.split("/").pop();
        const filterDestinations = getDataByPathParams(
            destinations,
            "country",
            country
        );
        sendResponse(res, 200, filterDestinations);
    } else {
        sendResponse(res, 404, {
            error: "not found",
            message: "The requested route does not exist",
        });
    }
});

server.listen(PORT, () => console.log(`Connected on port: ${PORT}`));
