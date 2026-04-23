export const runtime = "nodejs";

export default function handler(req, res) {
    const role = req.headers["x-role"];

    res.setHeader("x-role", role || "none");

    if (role === "admin") {
        return res.status(200).json({
            flag: process.env.FLAG
        });
    }

    return res.status(403).json({
        error: "Forbidden"
    });
}