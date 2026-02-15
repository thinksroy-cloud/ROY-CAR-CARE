# Fix Plan: Undo Gallery & Fix Header

## Issues Identified

### 1. Broken Navigation/Header Structure (index.html)
- Line ~53: Missing closing `</ul>` tag for nav-menu
- Line ~60: Hamburger div incorrectly placed inside the ul
- This causes HTML structure issues

### 2. Gallery Section Needs Restoration
The current premium gallery has complex slider code that needs to be simplified to original

## Plan

### Step 1: Fix Navigation/Header Section (index.html)
Fix the broken HTML structure:
- Close the nav-menu ul properly
- Move hamburger outside the ul
- Restore proper nesting

### Step 2: Restore Original Gallery Section (index.html)
Simplify the gallery to original slider format without premium features:
- Remove premium slider wrapper divs
- Restore original slider-track structure
- Keep the 12 gallery images but in simpler format

### Step 3: Clean up CSS (styles.css)
- Remove premium gallery slider styles
- Keep only essential lightbox styles
- Remove complex premium slider CSS

### Step 4: Simplify JavaScript (script.js)
- Remove premium gallery slider init code
- Keep simple gallery slider functionality
- Remove duplicate gallery code

## Files to Edit
1. `/Users/anikroy/Desktop/RCC 3/index.html` - Fix navigation structure & simplify gallery
2. `/Users/anikroy/Desktop/RCC 3/styles.css` - Remove premium slider CSS
3. `/Users/anikroy/Desktop/RCC 3/script.js` - Remove duplicate gallery code

## Follow-up Steps
1. Test navigation hamburger menu
2. Verify gallery slider works
3. Test lightbox functionality
4. Check responsive design

