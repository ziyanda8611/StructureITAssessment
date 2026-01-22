const fs = require('fs');
const path = require('path');

class AllureHelper {
    static attachScreenshot(screenshotPath, name = 'Screenshot', world = null) {
        if (!screenshotPath || !fs.existsSync(screenshotPath)) {
            console.log('[WARN] Screenshot path not found for Allure attachment');
            return;
        }
        
        try {
            // Read screenshot file as buffer
            const screenshotBuffer = fs.readFileSync(screenshotPath);
            
            // Try to attach to Allure via the world context (cucumber attach)
            if (world && typeof world.attach === 'function') {
                world.attach(screenshotBuffer, 'image/png');
                console.log(`[INFO] Screenshot attached to Cucumber/Allure report: ${name}`);
                return;
            }
            
            // If no world context, just log that screenshot was captured
            console.log(`[INFO] Screenshot captured: ${path.basename(screenshotPath)} (${name})`);
            
        } catch (error) {
            console.error('[ERROR] Failed to attach screenshot to Allure:', error.message);
        }
    }
    
    static addStep(stepName, status = 'passed') {
        try {
            let allure;
            try {
                allure = require('allure-cucumberjs').allure;
            } catch (error) {
                return;
            }
            
            allure.step(stepName, () => {
                // Step implementation
            });
            console.log(`[INFO] Allure step added: ${stepName} - ${status}`);
        } catch (error) {
            console.error('[ERROR] Failed to add Allure step:', error.message);
        }
    }
    
    static addDescription(description) {
        try {
            let allure;
            try {
                allure = require('allure-cucumberjs').allure;
            } catch (error) {
                return;
            }
            
            allure.description(description);
            console.log(`[INFO] Allure description added: ${description}`);
        } catch (error) {
            console.error('[ERROR] Failed to add Allure description:', error.message);
        }
    }
    
    static addSeverity(severity = 'normal') {
        try {
            let allure;
            try {
                allure = require('allure-cucumberjs').allure;
            } catch (error) {
                // Allure not available, skip silently
                return;
            }
            
            if (allure && typeof allure.severity === 'function') {
                allure.severity(severity);
                console.log(`[INFO] Allure severity set: ${severity}`);
            }
        } catch (error) {
            console.error('[ERROR] Failed to set Allure severity:', error.message);
        }
    }
    
    static addTag(tag) {
        try {
            let allure;
            try {
                allure = require('allure-cucumberjs').allure;
            } catch (error) {
                return;
            }
            
            allure.tag(tag);
            console.log(`[INFO] Allure tag added: ${tag}`);
        } catch (error) {
            console.error('[ERROR] Failed to add Allure tag:', error.message);
        }
    }
    
    static addEnvironment(key, value) {
        try {
            let allure;
            try {
                allure = require('allure-cucumberjs').allure;
            } catch (error) {
                return;
            }
            
            allure.parameter(key, value);
            console.log(`[INFO] Allure environment parameter added: ${key} = ${value}`);
        } catch (error) {
            // Silently fail for environment parameters as they're not critical
        }
    }
}

module.exports = AllureHelper;