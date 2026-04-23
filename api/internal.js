export default function handler(req, res) {
    res.status(403).json({
        error: "Internal access only"
    });
}