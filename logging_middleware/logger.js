

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhdi5zYy51NGFpZTIzMDEyQGF2LnN0dWRlbnRzLmFtcml0YS5lZHUiLCJleHAiOjE3NzgwNjQ4ODAsImlhdCI6MTc3ODA2Mzk4MCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjNjZTcxODM2LWFlZjQtNDFjYi05NDVmLTgzZTZmN2Y4YzI0ZCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImVkYXBhbGFwYXRpIHZlbmthdGEgYmFsYSBqeW90aGkgc3dhcm9vcCIsInN1YiI6ImJjZjg2Y2EyLWRlNjgtNGY3Zi04ZTFhLTUyNmFhZjVmYjJlOCJ9LCJlbWFpbCI6ImF2LnNjLnU0YWllMjMwMTJAYXYuc3R1ZGVudHMuYW1yaXRhLmVkdSIsIm5hbWUiOiJlZGFwYWxhcGF0aSB2ZW5rYXRhIGJhbGEganlvdGhpIHN3YXJvb3AiLCJyb2xsTm8iOiJhdi5zYy51NGFpZTIzMDEyIiwiYWNjZXNzQ29kZSI6IlBUQk1tUSIsImNsaWVudElEIjoiYmNmODZjYTItZGU2OC00ZjdmLThlMWEtNTI2YWFmNWZiMmU4IiwiY2xpZW50U2VjcmV0IjoiQmZ6bWNDeERRZUJ0UHZnaCJ9.knnKieBzaS2KiOoxcjFQCAu7JfnJz7Yo-bLC5xYdgjo";

async function Log(stack, level, pkg, message) {
    try {
        const response = await fetch("http://20.207.122.201/evaluation-service/logs", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${TOKEN}`
            },
            body: JSON.stringify({
                stack,
                level,
                package: pkg,
                message
            })
        });

        const data = await response.json();
        console.log("Log Success:", data);
    } catch (error) {
        console.error("Log Error:", error);
    }
}

module.exports = Log;