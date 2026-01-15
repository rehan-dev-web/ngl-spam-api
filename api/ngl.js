const crypto = require("crypto");

export default async function handler(req, res) {
    // ambil parameter dari query url
    const { msg, count, user } = req.query;

    if (!msg || !count || !user) {
        return res.status(400).json({ 
            status: "error", 
            message: "parameternya isi dulu han (msg, count, user)" 
        });
    }

    const total = parseInt(count);
    let sent = 0;

    for (let i = 0; i < total; i++) {
        try {
            const deviceId = crypto.randomBytes(21).toString("hex");
            const url = "https://ngl.link/api/submit";
            
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
                    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
                    "X-Requested-With": "XMLHttpRequest",
                    "Referer": `https://ngl.link/${user}`,
                    "Origin": "https://ngl.link"
                },
                body: `username=${user}&question=${msg}&deviceId=${deviceId}&gameSlug=&referrer=`
            });

            if (response.ok) {
                sent++;
            } else {
                // kalo udah kena limit dari server ngl, stop aja
                break;
            }
        } catch (err) {
            break;
        }
    }

    return res.status(200).json({
        status: "success",
        sent: sent,
        target: user,
        message: `berhasil kirim ${sent} pesan`
    });
}
