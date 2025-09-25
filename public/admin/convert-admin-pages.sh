#!/bin/bash

# Admin Page Conversion Script
# This script helps convert old admin pages to use the new modular structure

# Function to convert an admin page
convert_admin_page() {
    local filename="$1"
    local page_title="$2"
    
    echo "Converting $filename to modular structure..."
    
    # Create backup
    cp "$filename" "${filename%.*}-old.html"
    
    # Extract the main content (everything between the content div and closing main)
    # This is a template - manual extraction will be needed for each page
    echo "Backup created: ${filename%.*}-old.html"
    echo "Please manually update $filename using the modular template:"
    echo "1. Replace HTML structure with modular template"
    echo "2. Move page content to the page content div"
    echo "3. Update page title to: $page_title"
    echo "4. Add admin-layout.js script"
    echo ""
}

# List of admin pages that need conversion
echo "=== Admin Pages Conversion Status ==="
echo ""
echo "✅ Completed:"
echo "- dashboard.html (converted to modular)"
echo "- employees.html (converted to modular)"  
echo "- projects.html (converted to modular)"
echo "- profile.html (converted to modular)"
echo ""
echo "⏳ Pending Conversion:"

# Check which pages still need conversion
for file in *.html; do
    if [[ "$file" != *"-old.html" && "$file" != *"-new.html" && "$file" != "dashboard.html" && "$file" != "employees.html" && "$file" != "projects.html" && "$file" != "profile.html" ]]; then
        # Check if it uses old structure (has sidebar in HTML)
        if grep -q "w-64 bg-white shadow" "$file" 2>/dev/null; then
            echo "- $file (needs conversion)"
        fi
    fi
done

echo ""
echo "=== Modular Structure Benefits ==="
echo "✅ Single sidebar component (components/sidebar.html)"
echo "✅ Single header component (components/header.html)"
echo "✅ Automatic active nav highlighting"
echo "✅ Consistent responsive design"
echo "✅ Centralized layout management"
echo "✅ Easy maintenance - fix once, applies everywhere"

echo ""
echo "To convert a page manually:"
echo "1. Use the base template from components/base-template.html"
echo "2. Replace 'PAGE CONTENT GOES HERE' with your page content"
echo "3. The layout system will handle sidebar, header, navigation highlighting"
