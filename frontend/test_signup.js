const fetch = require('node-fetch'); // Node 18+ has native fetch, but wait, this is Node, let's just use native fetch if available, or https

async function testSignup() {
  const payload = {
    name: "Test User",
    email: `test${Date.now()}@example.com`,
    password: "password123"
  };

  console.log("Sending payload:", payload);

  try {
    const response = await fetch('http://localhost:8080/api/auth/signup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    console.log("Status:", response.status);
    const text = await response.text();
    console.log("Response:", text);
  } catch (e) {
    console.error("Error:", e);
  }
}

testSignup();
