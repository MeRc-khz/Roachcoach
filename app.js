// Import Firebase functions (will need actual config later)
// import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
// import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

document.addEventListener('alpine:init', () => {
    Alpine.data('app', () => ({
        map: null,
        userMarker: null,

        init() {
            this.initMap();
            this.registerSW();
        },

        initMap() {
            // Default to a central location if geolocation fails or is pending
            this.map = L.map('map').setView([34.0522, -118.2437], 13); // LA coordinates as default

            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 19,
                attribution: '© OpenStreetMap'
            }).addTo(this.map);

            // Try to get actual location
            this.locateUser();
        },

        locateUser() {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        const lat = position.coords.latitude;
                        const lng = position.coords.longitude;

                        this.map.setView([lat, lng], 15);

                        if (this.userMarker) {
                            this.userMarker.setLatLng([lat, lng]);
                        } else {
                            this.userMarker = L.marker([lat, lng]).addTo(this.map)
                                .bindPopup('You are here').openPopup();
                        }
                    },
                    (error) => {
                        console.error("Error getting location:", error);
                        alert("Could not get your location. Using default.");
                    }
                );
            }
        },

        registerSW() {
            if ('serviceWorker' in navigator) {
                navigator.serviceWorker.register('/sw.js')
                    .then(reg => console.log('SW registered', reg))
                    .catch(err => console.log('SW registration failed', err));
            }
        }
    }));
});
