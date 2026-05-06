export default async function Log(stack: string, level: string, pkg: string, message: string) {
    try {
        await fetch('/api/log', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ stack, level, pkg, message })
        });
    } catch (e) {
        console.error("Failed to send log to proxy", e);
    }
}
