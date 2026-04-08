// Simple HTTP server handling root and health check routes
const server = Bun.serve({
	port: 3000,
	fetch(req) {
		const url = new URL(req.url);

		if (url.pathname === "/") {
			return new Response("Hello from Conductor sandbox!", {
				headers: { "Content-Type": "text/plain" },
			});
		}

		if (url.pathname === "/health") {
			return Response.json({ status: "ok", uptime: process.uptime(), timestamp: new Date().toISOString() });
		}

		// Return 404 for any unrecognized paths
		return new Response("Not Found", { status: 404 });
	},
});

console.log(`Server running at http://localhost:${server.port}`);
