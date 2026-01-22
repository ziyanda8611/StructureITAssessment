const path = require('path');
const fs = require('fs');

class ScreenshotHelper {
    static async captureScreenshot(page, testName, status = 'step') {
        try {
            const screenshotsDir = path.join(process.cwd(), 'allure-results', 'screenshots');
            
            // Ensure screenshots directory exists
            if (!fs.existsSync(screenshotsDir)) {
                fs.mkdirSync(screenshotsDir, { recursive: true });
            }
            
            const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
            const sanitizedTestName = testName.replace(/[^a-z0-9]/gi, '_').toLowerCase();
            const screenshotName = `${sanitizedTestName}_${status}_${timestamp}.png`;
            const screenshotPath = path.join(screenshotsDir, screenshotName);
            
            await page.screenshot({ 
                path: screenshotPath, 
                fullPage: true
            });
            
            console.log(`[INFO] Screenshot captured: ${screenshotPath}`);
            return screenshotPath;
        } catch (error) {
            console.error('[ERROR] Failed to capture screenshot:', error.message);
            return null;
        }
    }
    
    static async captureElementScreenshot(page, elementSelector, testName, status = 'element') {
        try {
            const screenshotsDir = path.join(process.cwd(), 'allure-results', 'screenshots');
            
            // Ensure screenshots directory exists
            if (!fs.existsSync(screenshotsDir)) {
                fs.mkdirSync(screenshotsDir, { recursive: true });
            }
            
            const element = await page.locator(elementSelector).first();
            
            if (await element.isVisible()) {
                const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
                const sanitizedTestName = testName.replace(/[^a-z0-9]/gi, '_').toLowerCase();
                const screenshotName = `${sanitizedTestName}_${status}_${timestamp}.png`;
                const screenshotPath = path.join(screenshotsDir, screenshotName);
                
                await element.screenshot({ 
                    path: screenshotPath
                });
                
                console.log(`[INFO] Element screenshot captured: ${screenshotPath}`);
                return screenshotPath;
            }
        } catch (error) {
            console.error('[ERROR] Failed to capture element screenshot:', error.message);
            return null;
        }
    }
    
    static getRelativeScreenshotPath(absolutePath) {
        if (!absolutePath) return null;
        return path.relative(process.cwd(), absolutePath);
    }
}

module.exports = ScreenshotHelper;