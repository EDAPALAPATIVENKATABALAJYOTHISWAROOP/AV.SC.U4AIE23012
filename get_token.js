const credentials = {
    "clientID": "bcf86ca2-de68-4f7f-8e1a-526aaf5fb2e8",
    "clientSecret": "BfzmcCxDQeBtPvgh",
    "name": "edapalapati venkata bala jyothi swaroop",
    "email": "av.sc.u4aie23012@av.students.amrita.edu",
    "rollNo": "av.sc.u4aie23012",
    "accessCode": "PTBMmQ"
};

async function getToken() {
    try {
        console.log("Trying evaluation-service auth...");
        let response = await fetch("http://20.207.122.201/evaluation-service/auth", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(credentials)
        });
        let text = await response.text();
        console.log("Status:", response.status);
        console.log("Response text:", text);
        
        if (response.status === 200 || response.status === 201) {
            const data = JSON.parse(text);
            const fs = require('fs');
            // update authresponse.txt
            fs.writeFileSync('authresponse.txt', JSON.stringify(data, null, 4));
            
            // update logger.js
            let loggerPath = 'logging_middleware/logger.js';
            let loggerContent = fs.readFileSync(loggerPath, 'utf8');
            loggerContent = loggerContent.replace(/const TOKEN = ".*";/, `const TOKEN = "${data.access_token}";`);
            fs.writeFileSync(loggerPath, loggerContent);
            console.log("Automatically updated tokens in files.");
        }
    } catch(e) {
        console.log("Error 1:", e.message);
    }
}
getToken();
