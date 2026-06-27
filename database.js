// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD1VXfnuYjXgCvsYKyiOijH8KF0Osi_NGQ",
  authDomain: "pm-hotel-db.firebaseapp.com",
  projectId: "pm-hotel-db",
  storageBucket: "pm-hotel-db.firebasestorage.app",
  messagingSenderId: "191610461950",
  appId: "1:191610461950:web:f86ecee8c1c5159eb8cfaf",
  measurementId: "G-EHSJMT4D72"
};

// Initialize Firebase using the Compat SDK
const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Function to load the menu dynamically from Firestore
async function loadMenu() {
    const menuGrid = document.getElementById('dynamic-menu-grid');
    
    // Add a loading message while waiting for the database
    menuGrid.innerHTML = '<p class="text-center" style="grid-column: 1 / -1; color: var(--primary-color);">Loading menu from database...</p>';

    try {
        // Fetch all documents from the "menu_items" collection
        const querySnapshot = await db.collection("menu_items").get();
        
        if (querySnapshot.empty) {
            menuGrid.innerHTML = '<p class="text-center" style="grid-column: 1 / -1; color: var(--text-muted);">The menu is currently empty. Please add items in the Firebase Database.</p>';
            return;
        }

        // Clear the loading message
        menuGrid.innerHTML = ''; 

        // Loop through each item in the database and add it to the website
        let delay = 0;
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            
            const itemName = data.name || data.Name || data.title || doc.id || 'Unnamed Dish';
            const itemPrice = data.price || data.Price || '0';
            const itemDesc = data.description || data.Description || data.discription || data.Discription || '<span style="color:red">No description provided (check spelling in Firebase)</span>';
            
            const imageUrl = data.image || data.Image || data.imageUrl || data.image_url || '';
            const imageHTML = imageUrl ? `<img src="${imageUrl}" alt="${itemName}" class="menu-item-image">` : '';

            const itemHTML = `
                <div class="menu-item slide-up visible" style="transition-delay: ${delay}s; padding: 0; overflow: hidden;">
                    ${imageHTML}
                    <div style="padding: 1.5rem;">
                        <div class="menu-item-header">
                            <h3 class="menu-item-title">${itemName}</h3>
                            <span class="menu-item-price">₹${itemPrice}</span>
                        </div>
                        <p class="menu-item-desc">${itemDesc}</p>
                    </div>
                </div>
            `;
            menuGrid.innerHTML += itemHTML;
            delay += 0.2; // Stagger the animation slightly for each item
        });
    } catch (error) {
        console.error("Error fetching menu:", error);
        menuGrid.innerHTML = '<p class="text-center" style="grid-column: 1 / -1; color: red;">Could not connect to the database. Make sure Firestore is enabled and rules are set correctly.</p>';
    }
}

// Automatically load the menu when the page is ready
document.addEventListener('DOMContentLoaded', loadMenu);
