import { chromium } from "playwright";
import fs from "fs";
import path from "path";

(async () => {
  console.log("Starting ResumeCraft Browser Integration Test...");
  const browser = await chromium.launch({ 
    headless: true,
    channel: "chrome"
  });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 }
  });
  const page = await context.newPage();

  // Forward browser logs to terminal
  page.on("console", msg => console.log(`BROWSER LOG: [${msg.type()}] ${msg.text()}`));
  page.on("pageerror", err => console.log(`BROWSER ERROR: ${err.message}\nStack: ${err.stack}`));

  try {
    // Navigate to page
    console.log("Navigating to http://localhost:5173/...");
    await page.goto("http://localhost:5173/", { waitUntil: "networkidle" });

    // Verify Auth Page is visible
    const brandName = await page.textContent("h1");
    console.log(`Landing Page Title text: "${brandName.trim()}"`);
    if (!brandName.includes("ResumeCraft")) {
      throw new Error("Brand name 'ResumeCraft' not found on landing page.");
    }

    // Toggle to Sign Up
    console.log("Switching to Sign Up mode...");
    await page.click("button:has-text('Sign Up')");

    // Generate random email to avoid collision
    const randomSuffix = Math.floor(Math.random() * 100000);
    const testEmail = `tester_${randomSuffix}@resumecraft.com`;
    const testPassword = "Password123!";

    console.log(`Signing up with email: ${testEmail}`);
    await page.fill("input[type='email']", testEmail);
    // Find all password inputs (there are two: Password and Confirm Password)
    const passwordInputs = await page.$$("input[type='password']");
    if (passwordInputs.length < 2) {
      throw new Error("Expected two password fields in Sign Up mode.");
    }
    await passwordInputs[0].fill(testPassword);
    await passwordInputs[1].fill(testPassword);

    // Submit Sign Up Form
    console.log("Submitting sign-up form...");
    await page.click("button[type='submit']");

    // Wait for Dashboard to load (checking for "Your Resumes" heading)
    console.log("Waiting for Dashboard to load...");
    await page.waitForSelector("h1:has-text('Your Resumes')", { timeout: 15000 });
    console.log("Successfully logged in! Dashboard is visible.");

    // Create a new resume
    console.log("Creating a new resume...");
    await page.click("button:has-text('Create New')");
    await page.waitForSelector("input[placeholder='e.g. Software Engineer Resume']");
    
    const resumeTitle = `Automation Test Resume ${randomSuffix}`;
    await page.fill("input[placeholder='e.g. Software Engineer Resume']", resumeTitle);
    
    // Submit creation modal
    await page.click("button[type='submit']");

    // Wait for Resume Builder workspace to load
    console.log("Waiting for Resume Builder to load...");
    await page.waitForSelector("button:has-text('Export PDF')", { timeout: 10000 });
    console.log("Resume Builder loaded successfully!");

    // Verify auto-saving indicator is present
    const saveIndicator = await page.textContent("header div.flex-1 span.font-semibold");
    console.log(`Save status indicator: "${saveIndicator.trim()}"`);

    // Enter personal info
    console.log("Filling in Personal Details...");
    await page.fill("input[name='name']", "Jane Doe");
    await page.fill("input[name='title']", "Lead Systems Architect");
    await page.fill("input[name='phone']", "+1 (555) 123-4567");
    await page.fill("input[name='location']", "Seattle, WA");
    await page.fill("textarea[name='summary']", "Highly experienced Lead Systems Architect specializing in designing cloud systems and microservices.");

    // Switch to Skills Tab
    console.log("Switching to Skills section...");
    await page.click("button:has-text('Skills')");
    await page.fill("input[placeholder*='Type a skill']", "Kubernetes");
    await page.press("input[placeholder*='Type a skill']", "Enter");
    await page.fill("input[placeholder*='Type a skill']", "GoLang");
    await page.press("input[placeholder*='Type a skill']", "Enter");

    // Check suggestions add
    console.log("Adding suggested skills...");
    await page.click("button:has-text('React')");

    // Switch to Work Experience Tab
    console.log("Switching to Work Experience section...");
    await page.click("button:has-text('Work')");
    await page.click("button:has-text('Add Experience')");
    
    // Fill first job details
    await page.fill("input[placeholder='Acme Corp']", "CloudTech Inc");
    await page.fill("input[placeholder='Full Stack Engineer']", "Staff Architect");
    await page.fill("input[placeholder='New York, NY (Remote)']", "Seattle, WA");
    await page.fill("input[placeholder='MM/YYYY or Year'] >> nth=0", "02/2022");
    await page.check("input[type='checkbox']"); // Check current job
    await page.fill("textarea[placeholder*='Developed and maintained']", "• Led migraton of legacy monolith to Kubernetes.\n• Improved API response times by 40% using Redis caching.");

    // Verify preview renders correctly
    console.log("Verifying live preview content...");
    const previewContent = await page.textContent("#resume-preview-root");
    if (!previewContent.includes("Jane Doe") || !previewContent.includes("Lead Systems Architect")) {
      throw new Error("Live preview does not match form inputs.");
    }
    console.log("Live preview matches inputs!");

    // Switch templates
    console.log("Testing template switching...");
    await page.selectOption("select", "classic");
    console.log("Template switched to Classic.");
    await page.waitForTimeout(1000);

    await page.selectOption("select", "minimal");
    console.log("Template switched to Minimal.");
    await page.waitForTimeout(1000);

    // Switch colors
    console.log("Testing accent color switching...");
    // Choose Emerald color
    await page.click("button[title='Emerald']");
    await page.waitForTimeout(1000);

    // Download PDF
    console.log("Triggering PDF export download...");
    const downloadPromise = page.waitForEvent("download");
    await page.click("button:has-text('Export PDF')");
    const download = await downloadPromise;
    const downloadPath = path.join(".", download.suggestedFilename());
    await download.saveAs(downloadPath);
    console.log(`PDF downloaded successfully to: ${downloadPath}`);

    // Verify downloaded PDF exists
    if (fs.existsSync(downloadPath)) {
      console.log(`PDF File verified. Size: ${fs.statSync(downloadPath).size} bytes`);
      fs.unlinkSync(downloadPath); // Clean up PDF file
    } else {
      throw new Error("PDF download completed but file not found on disk.");
    }

    // Go back to Dashboard
    console.log("Returning to Dashboard...");
    await page.click("button[title='Back to Dashboard']");
    await page.waitForSelector("h1:has-text('Your Resumes')");

    // Delete the resume
    console.log("Deleting the test resume...");
    page.once("dialog", async (dialog) => {
      console.log(`Confirming delete dialog: "${dialog.message()}"`);
      await dialog.accept();
    });
    // Click the Trash icon for the resume
    await page.click("button[title='Delete Resume']");
    await page.waitForTimeout(2000); // Wait for deletion animation

    // Verify resume list is empty
    const textContent = await page.textContent("main");
    if (textContent.includes(resumeTitle)) {
      throw new Error("Resume was not deleted successfully.");
    }
    console.log("Test resume deleted successfully!");

    // Log out
    console.log("Logging out...");
    await page.click("button:has-text('Sign Out')");
    await page.waitForSelector("h2:has-text('Welcome back')");
    console.log("Logged out successfully. Test complete!");

  } catch (err) {
    console.error("Test Failed: ", err);
    process.exit(1);
  } finally {
    await browser.close();
  }
})();
