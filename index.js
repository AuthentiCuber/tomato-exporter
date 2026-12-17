const https = require('https');
const http = require('http');

// ignore self signed certificates
process.env["NODE_TLS_REJECT_UNAUTHORIZED"] = 0;


function makeRequest(options) {
    return new Promise((resolve, reject) => {
        // use http or https here, depending on your access config
        const req = https.request(options , (res) => {
            let body = '';

            res.on('data', (chunk) => {
                body += chunk.toString('utf8', 0, chunk.length);
            });

            res.on('end', () => {
                resolve(body);
            });
            res.on('error', reject);
        });

        req.on('error', reject);
        req.end();
    });
}

function parseTomatoToJSON(tomato) {
    // this probably isn't great, but FT outputs JS variable declarations
    // and I don't know how to do it safer
    eval(tomato);
    // choose all the data you want here
    return JSON.stringify({
        "router_ip": nvram.lan_ipaddr,
        "active_leases": dhcpd_lease.length,
        "wl_devices": wldev.length
    });
}

const reqOptions = {
    // use your router ip or hostname
    hostname: process.env.HOST,

    // also exec=netdev, but that's not as useful
    path: `/update.cgi?_http_id=${process.env.HTTP_ID}&exec=devlist`,
    
    // you can also POST to modify settings
    // see the HA integrations for how to do that
    method: 'GET',

    auth: `${process.env.USERNAME}:${process.env.PASSWORD}`,
}


const server = http.createServer(async (req, res) => {
    let json = '';
    try {
        const data = await makeRequest(reqOptions);
        json = parseTomatoToJSON(data);

        res.writeHead(200, { 'Content-Type': 'application/json' });
    } catch (err) {
        console.error("Request failed:", err);

        res.writeHead(500);
    }

    res.end(json);
});

server.listen(8080, () => {
    console.log('Server running on port 8080');
});
