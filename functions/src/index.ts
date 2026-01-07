// eslint-disable-next-line import/no-unresolved
import { onRequest } from "firebase-functions/v2/https";

export const helloApi = onRequest((req, res) => {
    res.status(200).json({
        message: "Hello from onRequest Cloud Function 🚀",
        method: req.method,
    });
});
