// Function to handle mouseover event
function handleMouseOver(event) {
    event.currentTarget.style.transform = 'scale(1.05)';
    event.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
}

// Function to handle mouseleave event
function handleMouseLeave(event) {
    event.currentTarget.style.transform = 'scale(1)';
    event.currentTarget.style.boxShadow = 'none';
}

// Function to handle focus event
function handleFocus(event) {
    event.currentTarget.style.outline = '3px solid #007bff';
    event.currentTarget.style.backgroundColor = '#e3f2fd';
}

// Function to handle blur event
function handleBlur(event) {
    event.currentTarget.style.outline = 'none';
    event.currentTarget.style.backgroundColor = 'transparent';
}

// Function to add tabindex attributes
function addTabIndex() {
    console.log('addTabIndex function triggered on page load');
    
    const figures = document.querySelectorAll('figure');
    
    // Loop through each figure and add tabindex
    for (let i = 0; i < figures.length; i++) {
        figures[i].setAttribute('tabindex', '0');
        console.log(`Added tabindex to figure ${i + 1}`);
    }
}

// Initialize event listeners when page loads
function initializeGallery() {
    console.log('Page loaded, initializing gallery...');
    
    const figures = document.querySelectorAll('figure');
    
    // Add event listeners to each figure
    figures.forEach(figure => {
        // Mouse events
        figure.addEventListener('mouseover', handleMouseOver);
        figure.addEventListener('mouseleave', handleMouseLeave);
        
        // Focus events for keyboard accessibility
        figure.addEventListener('focus', handleFocus);
        figure.addEventListener('blur', handleBlur);
    });
    
    // Add tabindex attributes
    addTabIndex();
}

// Add onload event listener
window.addEventListener('load', initializeGallery);