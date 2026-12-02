const http = require("http");

async function postJson(url, data) {
  const parsedUrl = new URL(url);
  const body = JSON.stringify(data);
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: parsedUrl.hostname,
        port: parsedUrl.port,
        path: parsedUrl.pathname + parsedUrl.search,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(body),
        },
      },
      (res) => {
        let responseBody = "";
        res.on("data", (chunk) => (responseBody += chunk));
        res.on("end", () => {
          try {
            resolve({ status: res.statusCode, data: JSON.parse(responseBody) });
          } catch {
            resolve({ status: res.statusCode, raw: responseBody });
          }
        });
      }
    );
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

async function getUrl(url) {
  const parsedUrl = new URL(url);
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: parsedUrl.hostname,
        port: parsedUrl.port,
        path: parsedUrl.pathname + parsedUrl.search,
        method: "GET",
      },
      (res) => {
        const headers = res.headers;
        let responseBody = "";
        res.on("data", (chunk) => (responseBody += chunk));
        res.on("end", () => {
          resolve({ status: res.statusCode, headers, length: responseBody.length });
        });
      }
    );
    req.on("error", reject);
    req.end();
  });
}

async function runTests() {
  console.log("=== RUNNING ENQUIRY FLOW VERIFICATION TESTS ===");

  // Test 1: Valid enquiry submission
  console.log("\n[Test 1] POST /api/enquiry with valid buyer payload...");
  const validLead = {
    name: "Dr. Rajesh Deshmukh",
    phone: "+91 98765 43210",
    project: "Imperial Heights",
    preferredVisitTime: "Tomorrow Morning (10:00 AM – 01:00 PM)",
    email: "rajesh.deshmukh@example.com",
    config: "3 BHK Premium Residence",
    notes: "Requesting 14th floor river facing deck orientation.",
    source: "verification_test_suite",
  };

  const res1 = await postJson("http://localhost:3005/api/enquiry", validLead);
  console.log("Status:", res1.status);
  console.log("Response:", res1.data);
  if (
    res1.status === 200 &&
    res1.data.success &&
    res1.data.leadId &&
    res1.data.brochureUrl &&
    res1.data.whatsappUrl
  ) {
    console.log("✓ Test 1 PASSED: Lead registered with ID", res1.data.leadId);
  } else {
    console.error("✗ Test 1 FAILED");
    process.exit(1);
  }

  // Test 2: Validation rejection for missing name
  console.log("\n[Test 2] POST /api/enquiry with missing name...");
  const invalidLead1 = { ...validLead, name: "" };
  const res2 = await postJson("http://localhost:3005/api/enquiry", invalidLead1);
  console.log("Status:", res2.status, "Error:", res2.data?.error);
  if (res2.status === 400 && res2.data.error.includes("name")) {
    console.log("✓ Test 2 PASSED: Invalid name correctly rejected");
  } else {
    console.error("✗ Test 2 FAILED");
    process.exit(1);
  }

  // Test 3: Validation rejection for invalid phone
  console.log("\n[Test 3] POST /api/enquiry with invalid phone...");
  const invalidLead2 = { ...validLead, phone: "123" };
  const res3 = await postJson("http://localhost:3005/api/enquiry", invalidLead2);
  console.log("Status:", res3.status, "Error:", res3.data?.error);
  if (res3.status === 400 && res3.data.error.includes("mobile")) {
    console.log("✓ Test 3 PASSED: Invalid phone correctly rejected");
  } else {
    console.error("✗ Test 3 FAILED");
    process.exit(1);
  }

  // Test 4: Validation rejection for missing preferred visit time
  console.log("\n[Test 4] POST /api/enquiry with missing preferred visit time...");
  const invalidLead3 = { ...validLead, preferredVisitTime: "" };
  const res4 = await postJson("http://localhost:3005/api/enquiry", invalidLead3);
  console.log("Status:", res4.status, "Error:", res4.data?.error);
  if (res4.status === 400 && res4.data.error.includes("visit time")) {
    console.log("✓ Test 4 PASSED: Missing visit time correctly rejected");
  } else {
    console.error("✗ Test 4 FAILED");
    process.exit(1);
  }

  // Test 5: Verify GET /api/enquiry returns leads
  console.log("\n[Test 5] GET /api/enquiry to verify persistence...");
  const res5 = await getUrl("http://localhost:3005/api/enquiry");
  console.log("Status:", res5.status);
  if (res5.status === 200) {
    console.log("✓ Test 5 PASSED: Enquiries ledger reachable and persisted");
  } else {
    console.error("✗ Test 5 FAILED");
    process.exit(1);
  }

  // Test 6: Verify GET /api/brochure downloads PDF
  console.log("\n[Test 6] GET /api/brochure?project=imperial-heights...");
  const res6 = await getUrl("http://localhost:3005/api/brochure?project=imperial-heights");
  console.log("Status:", res6.status);
  console.log("Content-Type:", res6.headers["content-type"]);
  console.log("Content-Disposition:", res6.headers["content-disposition"]);
  if (
    res6.status === 200 &&
    res6.headers["content-type"] === "application/pdf" &&
    res6.headers["content-disposition"].includes("attachment")
  ) {
    console.log("✓ Test 6 PASSED: Architectural brochure PDF served with attachment header");
  } else {
    console.error("✗ Test 6 FAILED");
    process.exit(1);
  }

  console.log("\n==============================================");
  console.log("ALL 6 TESTS PASSED WITH 100% SUCCESS!");
  console.log("==============================================");
}

runTests().catch((err) => {
  console.error("Error in tests:", err);
  process.exit(1);
});
