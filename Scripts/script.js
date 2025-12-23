document.addEventListener("DOMContentLoaded", () => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

    const tripList = document.getElementById("tripList");
    const bookingList = document.getElementById("bookingList");
    const welcomeUser = document.getElementById("welcomeUser");

    if (!isLoggedIn || !currentUser) {
        alert("Please login first!");
        window.location.href = "login.html";
        return;
    }

    welcomeUser.textContent = `Welcome, ${currentUser.name || currentUser.username}`;

    const stops = [
        { id: 1, name: "Dadar", city: "Mumbai" },
        { id: 2, name: "Shivaji Nagar", city: "Pune" },
        { id: 3, name: "Camp", city: "Pune" },
        { id: 4, name: "Nashik Road", city: "Nashik" },
        { id: 5, name: "Wadi", city: "Nagpur" }
    ];

    const buses = [
        { id: 1, bus_number: "MH12AB1001", bus_name: "ExpressLine", bus_model: "Volvo AC", total_seats: 40 },
        { id: 2, bus_number: "MH12AB1002", bus_name: "CityLink", bus_model: "Tata Coach", total_seats: 35 },
        { id: 3, bus_number: "MH12AB1003", bus_name: "NightStar", bus_model: "Volvo Sleeper", total_seats: 30 },
        { id: 4, bus_number: "MH12AB1004", bus_name: "GreenRoute", bus_model: "Ashok Leyland", total_seats: 45 },
        { id: 5, bus_number: "MH12AB1005", bus_name: "FastGo", bus_model: "Scania", total_seats: 50 }
    ];

    let trips = JSON.parse(localStorage.getItem("trips")) || [
        { id: 1, from: "Mumbai", to: "Pune", busId: 1, departure: "07:30", arrival: "12:00", price: 450, availableSeats: 15 },
        { id: 2, from: "Nagpur", to: "Nashik", busId: 2, departure: "09:00", arrival: "14:30", price: 500, availableSeats: 20 },
        { id: 3, from: "Pune", to: "Mumbai", busId: 3, departure: "15:00", arrival: "20:00", price: 480, availableSeats: 10 },
        {id: 4, from: "Dombivli", to: "Swargate", busId: 4, departure: "07:55", arrival: "10.30", price: 300, availableSeats: 20}
    ];

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    function renderTrips() {
        tripList.innerHTML = "";
        trips.forEach((trip) => {
            const bus = buses.find(b => b.id === trip.busId);
            const div = document.createElement("div");
            div.classList.add("trip-card");

            div.innerHTML = `
                <h3>${trip.from} ➜ ${trip.to}</h3>
                <p>🚌 Bus: ${bus.bus_name} (${bus.bus_model})</p>
                <p>⏰ Departure: ${trip.departure} → Arrival: ${trip.arrival}</p>
                <p>💰 ₹${trip.price}</p>
                <p>🪑 Available Seats: ${trip.availableSeats}</p>
                <button class="book-btn" ${trip.availableSeats === 0 ? "disabled" : ""}>Book Now</button>
            `;

            div.querySelector(".book-btn").addEventListener("click", () => bookTrip(trip.id));
            tripList.appendChild(div);
        });
    }

    function bookTrip(tripId) {
        const trip = trips.find(t => t.id === tripId);
        if (!trip || trip.availableSeats === 0) {
            alert("No seats available for this trip!");
            return;
        }

        const modal = document.getElementById("bookingFormModal");
        const closeBtn = document.getElementById("closeModal");
        const form = document.getElementById("bookingForm");
        const stopSelect = document.getElementById("boardingStop");

        stopSelect.innerHTML = '<option value="">-- Select Stop --</option>';
        stops.forEach(stop => {
            const opt = document.createElement("option");
            opt.value = stop.name;
            opt.textContent = `${stop.name} (${stop.city})`;
            stopSelect.appendChild(opt);
        });

        modal.classList.remove("hidden");

        closeBtn.onclick = () => modal.classList.add("hidden");

        form.onsubmit = (e) => {
            e.preventDefault();

            const name = document.getElementById("passengerName").value.trim();
            const stop = document.getElementById("boardingStop").value;
            const seats = parseInt(document.getElementById("seatCount").value);

            if (!name || !stop || seats <= 0) {
                alert("Please fill all fields correctly!");
                return;
            }

            if (seats > trip.availableSeats) {
                alert("Not enough seats available!");
                return;
            }

            trip.availableSeats -= seats;
            const totalFare = trip.price * seats;

            const newBooking = {
                id: Date.now(),
                user: currentUser.email,
                passenger: name,
                from: trip.from,
                to: trip.to,
                stop,
                seats,
                price: totalFare,
                time: new Date().toLocaleString()
            };

            bookings.push(newBooking);
            localStorage.setItem("bookings", JSON.stringify(bookings));
            localStorage.setItem("trips", JSON.stringify(trips));

            modal.classList.add("hidden");
            form.reset();

            alert(`✅ Booking confirmed for ${name}!\nTotal Fare: ₹${totalFare}`);
            renderTrips();
            renderBookings();
        };
    }


    function cancelBooking(bookingId) {
        const booking = bookings.find(b => b.id === bookingId);
        if (!booking) return;

        const confirmCancel = confirm(`Cancel booking from ${booking.from} → ${booking.to}? (10% cancellation charge applies)`);
        if (!confirmCancel) return;

        const charge = booking.price * 0.1;
        const refund = booking.price - charge;

        const trip = trips.find(t => t.id === booking.tripId);
        if (trip) trip.availableSeats++;

        bookings = bookings.filter(b => b.id !== bookingId);

        localStorage.setItem("bookings", JSON.stringify(bookings));
        localStorage.setItem("trips", JSON.stringify(trips));

        alert(`❌ Booking cancelled. ₹${refund.toFixed(2)} refunded after ₹${charge.toFixed(2)} cancellation charge.`);
        renderTrips();
        renderBookings();
    }

    function renderBookings() {
        bookingList.innerHTML = "";
        const userBookings = bookings.filter(b => b.user === currentUser.email);

        if (userBookings.length === 0) {
            bookingList.innerHTML = "<p>No bookings yet!</p>";
            return;
        }

        userBookings.forEach(b => {
            const div = document.createElement("div");
            div.classList.add("trip-card");
            div.innerHTML = `
                <h3>${b.from} → ${b.to}</h3>
                <p>🕒 Booked at: ${b.time}</p>
                <p>💰 Price Paid: ₹${b.price}</p>
                <button class="cancel-btn">Cancel Booking</button>
            `;

            div.querySelector(".cancel-btn").addEventListener("click", () => cancelBooking(b.id));
            bookingList.appendChild(div);
        });
    }

    renderTrips();
    renderBookings();
});
