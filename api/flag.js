export const runtime = "nodejs";

export default function handler(req, res) {
    const role = req.headers["x-role"];
    const forwarded = req.headers["x-forwarded-for"];

    const ip = forwarded
        ? forwarded.split(",")[0].trim()
        : "unknown";

    res.setHeader("x-role", role || "none");
    res.setHeader("x-forwarded-for", forwarded || "none");

    if (role === "admin" || ip === "127.0.0.1") {
        console.log("FLAG =", process.env.FLAG);
        return res.status(200).json({
            flag: process.env.FLAG
        });
    }

    return res.status(403).json({
        error: "Forbidden"
    });
}