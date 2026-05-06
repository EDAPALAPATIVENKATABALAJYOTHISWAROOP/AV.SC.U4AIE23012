

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhdi5zYy51NGFpZTIzMDEyQGF2LnN0dWRlbnRzLmFtcml0YS5lZHUiLCJleHAiOjE3NzgwNjI3NDcsImlhdCI6MTc3ODA2MTg0NywiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImI1NDcxNTNlLWE3ZTctNGM3Ny05ZDA3LTNlZjI0OTQ5MjA1NyIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImVkYXBhbGFwYXRpIHZlbmthdGEgYmFsYSBqeW90aGkgc3dhcm9vcCIsInN1YiI6ImJjZjg2Y2EyLWRlNjgtNGY3Zi04ZTFhLTUyNmFhZjVmYjJlOCJ9LCJlbWFpbCI6ImF2LnNjLnU0YWllMjMwMTJAYXYuc3R1ZGVudHMuYW1yaXRhLmVkdSIsIm5hbWUiOiJlZGFwYWxhcGF0aSB2ZW5rYXRhIGJhbGEganlvdGhpIHN3YXJvb3AiLCJyb2xsTm8iOiJhdi5zYy51NGFpZTIzMDEyIiwiYWNjZXNzQ29kZSI6IlBUQk1tUSIsImNsaWVudElEIjoiYmNmODZjYTItZGU2OC00ZjdmLThlMWEtNTI2YWFmNWZiMmU4IiwiY2xpZW50U2VjcmV0IjoiQmZ6bWNDeERRZUJ0UHZnaCJ9.Tg-0wKqlLex4UbyUrRmPHsedM0signv6hAt8mLW0K_c";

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

export default Log;