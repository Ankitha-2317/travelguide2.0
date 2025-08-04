// Simple login simulation
document.getElementById('login-btn').addEventListener('click', function() {
  // (For demo purposes, no real authentication)
  document.getElementById('login-page').classList.add('hidden');
  document.getElementById('main-content').classList.remove('hidden');
  loadHome();
});

// Nav logic
const navItems = document.getElementsByClassName('nav-item');
for(const item of navItems) {
  item.addEventListener('click', function() {
    // Active UI
    for(const i of navItems) i.classList.remove('active');
    this.classList.add('active');
    // Route based on data-place
    const place = this.getAttribute('data-place');
    if(place === "home") loadHome();
    else if(place === "mysore") loadMysore();
    else if(place === "madikeri") loadMadikeri();
    else if(place === "chikkmagaluru") loadChik();
    else if(place === "rameshwaram") loadRameshwaram();
    else if(place === "kanyakumari") loadKanyakumari();
    else if(place === "manali") loadManali();
    else if(place === "weather") loadWeather();

    else if(place === "packages") loadPackages();
    else if(place === "about") loadAbout();
    else if(place === "booking") loadBooking();

  });
}

// --- Page loading functions ---
function loadHome() {
  setActiveNav('home');
  document.getElementById('content').innerHTML = `
    <h2>Welcome to Your Travel Companion!</h2>
    <div class="intro">
      Discover some of Karnataka's most beautiful travel destinations.<br><br>
      Click any destination on the left to explore:<br>
      <b>Mysore, Madikeri,</b> , <b>Chikkmagaluru</b>, <b>Rameshwaram</b>,<b>Kanyakumari</b> and <b>Manali</b>.<br>
      Each section highlights must-visit places, places to stay, and stunning photos—helping you plan your next adventure with ease!
    </div>
    <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80" alt="Scenic travel" style="width:100%;max-width:480px;border-radius:12px; box-shadow:0 2px 7px rgba(0,0,0,0.11); margin-bottom:2rem;">
  `;
}
function loadMysore() {
  setActiveNav('mysore');
  document.getElementById('content').innerHTML = `
    <h2>Mysore</h2>
    <div class="intro">
      Mysore, known for its rich heritage and royal history, is a must-visit destination in Karnataka.
      Explore the majestic Mysore Palace, the serene Chamundi Hill, and the beautiful Brindavan Gardens.
      Don't miss the vibrant local markets and delicious Mysore Pak sweets!
    <div class="place-section">
      <h3>Must-Visit Places:</h3>
      <ul>
        <li>Mysore Palace</li>
        <li>Chamundi Hill & Temple</li>
        <li>Brindavan Gardens</li>
        <li>St. Philomena’s Church</li>
        <li>Mysore Zoo</li>
      </ul>
    </div>
    <div class="place-section">
      <h3>Places to Stay:</h3>
      <ul>
        <li>Lalitha Mahal Palace Hotel</li>
        <li>Radisson Blu Plaza Hotel</li>
        <li>Royal Orchid Metropole</li>
        <li>Budget: Parklane Hotel, Palm Residency</li>
      </ul>
    </div>
    <div class="place-section">
      <h3>Photos</h3>
      <div class="place-photos">
        <img src="https://images.nativeplanet.com/img/2017/04/pic01-26-1493177754.jpg" alt="Mysore Palace">
        <img src="https://media.assettype.com/deccanherald%2F2025-06-10%2F11uaqb4l%2Ffile7zip4knwnxz1ijb2s9zu.jpg?w=undefined&auto=format%2Ccompress&fit=max" alt="Brindavan Gardens">
        <img src="https://escape2explore.s3.ap-south-1.amazonaws.com/StaticMedia/52330f82-23d2-4ce8-9579-94c153eb5fc9.jpg" alt="Chamundi Hill">
      </div>
    </div>
  `;
}
function loadMadikeri() {
  setActiveNav('madikeri');
  document.getElementById('content').innerHTML = `
    <h2>Madikeri</h2>
    <div class="intro">
      Madikeri, the capital of Coorg, is famous for its lush green hills, coffee plantations, and stunning waterfalls.
      Experience the serene beauty of Abbey Falls, visit the historic Madikeri Fort, and enjoy the panoramic views from Raja’s Seat.
      Coorg is also known for its rich culture and delicious cuisine.
    </div>
    <div class="place-section">
      <h3>Must-Visit Places:</h3>
      <ul>
        <li>Abbey Falls</li>
        <li>Raja’s Seat</li>
        <li>Talakaveri</li>
        <li>Omkareshwara Temple</li>
        <li>Coffee Plantations (tours)</li>
      </ul>
    </div>
    <div class="place-section">
      <h3>Places to Stay:</h3>
      <ul>
        <li>Taj Madikeri Resort & Spa</li>
        <li>Coorg Wilderness Resort</li>
        <li>KSTDC Mayura Valley View</li>
        <li>Trippers Stay</li>
        <li>Many homestays and coffee estate lodges</li>
      </ul>
    </div>
    <div class="place-section">
      <h3>Photos</h3>
      <div class="place-photos">
        <img src="https://blogs.tripzygo.in/wp-content/uploads/2025/02/abbey-waterfall-3-1024x491.jpg" alt="Abbey Falls">
        <img src="https://cdn1.tripoto.com/media/filter/tst/img/273202/TripDocument/1543954045_44779442_2571040896255989_8489391881501802496_o_2571040889589323.jpg.webp" alt="Raja’s Seat">
        <img src="https://i0.wp.com/mysuruinfrahub.com/wp-content/uploads/2023/10/talakaveri2.jpg?fit=1068%2C713&ssl=1" alt="Talakaveri">
      </div>
    </div>
  `;
}
function loadChik() {
  setActiveNav('chikkmagaluru');
  document.getElementById('content').innerHTML = `
    <h2>Chikkmagaluru</h2>
    <div class="intro">
      Chikkmagaluru, known for its coffee plantations and scenic hills, is a paradise for nature lovers.
      Explore the breathtaking Mullayanagiri Peak, visit the serene Hebbe Falls, and enjoy the lush greenery of Kemmangundi.
      Chikkmagaluru is also famous for its rich biodiversity and pleasant weather.
    </div>
    <div class="place-section">
      <h3>Must-Visit Places:</h3>
      <ul>
        <li>Mullayanagiri Peak</li>
        <li>coffee plantations</li>
        <li>bettad byraveshvara</li>
        <li>Kemmangundi</li>
        <li>Sringeri Temple</li>
      </ul>
    </div>
    <div class="place-section">
      <h3>Places to Stay:</h3>
      <ul>
        <li>The Serai Chikmagalur</li>
        <li>Gateway Hotel Chikmagalur</li>
        <li>Trivik Hotels</li>
        <li>Honeydewwz Exoticaa</li>
        <li>Jungle lodges, coffee estate stays, and budget hotels</li>
      </ul>
    </div>
    <div class="place-section">
      <h3>Photos</h3>
      <div class="place-photos">
        <img src="https://www.travelmalnad.com/blog_admin/wp-content/uploads/2021/09/mullyanagiri4.jpg" alt="Mullayanagiri">
        <img src="https://www.nativeplanet.com/img/2023/08/bettadabyraveshwara-1691583459.jpg?28072025062654" alt="bettad byraveshvara">
        <img src="https://assets.simplotel.com/simplotel/image/upload/x_0,y_246,w_4928,h_2772,r_0,c_crop,q_90,fl_progressive/w_500,f_auto,c_fit/the-serai-chikmagalur/11975609215_945078922b_o_hpdxbo" alt="coffee plantations">
      </div>
    </div>
  `;
}
function loadRameshwaram() {
  setActiveNav('rameshwaram');
  document.getElementById('content').innerHTML = `
    <h2>Rameshwaram</h2>
    <div class="intro">
      Rameshwaram is a sacred island town in Tamil Nadu, renowned for its magnificent temples, pristine beaches, and spiritual ambiance.
      It is one of the Char Dham pilgrimage sites, drawing visitors for its rich mythology and scenic coastline.
    </div>
    <div class="place-section">
      <h3>Must-Visit Places:</h3>
      <ul>
        <li>Ramanathaswamy Temple</li>
        <li>Pamban Bridge</li>
        <li>Dhanushkodi Beach</li>
        <li>Agni Theertham</li>
        <li>Gandhamadhana Parvatham</li>
      </ul>
    </div>
    <div class="place-section">
      <h3>Places to Stay:</h3>
      <ul>
        <li>Hotel Ashoka</li>
        <li>Daiwik Hotels</li>
        <li>Hyatt Place Rameswaram</li>
        <li>Hotel Brindavan Residency</li>
        <li>Budget: SS Grand, Jiwan Residency</li>
      </ul>
    </div>
    <div class="place-section">
      <h3>Photos</h3>
      <div class="place-photos">
        <img src="https://travelsetu.com/apps/uploads/new_destinations_photos/destination/2023/12/21/0b67f94e7a325fc1e986e2316c713418_1000x1000.jpg" alt="Ramanathaswamy Temple">
        <img src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgp55usO1gvrIYdbKW7VghBHbVXBvsNmj8R0V9T4-xKhB_Yd3nkf8CbpP5tp5M_HF03XH4_0eVxnLgF54oumeVDnKc7-X2mIsWGkhbVC3WsfshS64WIdZIinNCahypqAj8kUN6Tn0LSfJn46NGYKIBkVQBhb-sQxx21AfGM916jZqKCfg1Kracpl8mPBnRF/s1638/Gc0ZxgcWgAMvHJo_1638x1229_cr.jpg" alt="Pamban Bridge">
        <img src="https://i.redd.it/last-road-of-india-dhanushkodi-v0-q72vuh3zfq7e1.jpg?width=1080&format=pjpg&auto=webp&s=ff801742eac24559d5656de1cd9c3e08e1cb67a5" alt="Dhanushkodi Beach">
      </div>
    </div>
  `;
}

function loadKanyakumari() {
  setActiveNav('kanyakumari');
  document.getElementById('content').innerHTML = `
    <h2>Kanyakumari</h2>
    <div class="intro">
      Kanyakumari, India’s southernmost tip, is famed for its spectacular sunrises and sunsets, the confluence of three seas, and captivating cultural landmarks.
      Experience spiritual tranquility and natural beauty at this unique destination.
    </div>
    <div class="place-section">
      <h3>Must-Visit Places:</h3>
      <ul>
        <li>Kanyakumari Beach</li>
        <li>Vivekananda Rock Memorial</li>
        <li>Thiruvalluvar Statue</li>
        <li>Kanyakumari Temple</li>
        <li>Sunset View Point</li>
      </ul>
    </div>
    <div class="place-section">
      <h3>Places to Stay:</h3>
      <ul>
        <li>Hotel Sea View</li>
        <li>Annai Resorts & Spa</li>
        <li>Sparsa Resort</li>
        <li>Hotel Seaview</li>
        <li>Budget: New Cape Hotel, Hotel Sangam</li>
      </ul>
    </div>
    <div class="place-section">
      <h3>Photos</h3>
      <div class="place-photos">
        <img src="https://www.gokitetours.com/wp-content/uploads/2024/11/7-Best-things-to-do-in-Kanyakumari-Beach-for-a-Memorable-Experience.webp" alt="Kanyakumari Beach">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmHOWyg75E-nMmCAi2xpkQ8pepxU4z4BoARA&s" alt="Vivekananda Rock Memorial">
        <img src="https://media-cdn.tripadvisor.com/media/photo-s/16/b3/5f/45/thiruvalluvar-statue.jpg" alt="Thiruvalluvar Statue">
      </div>
    </div>
  `;
}

function loadManali() {
  setActiveNav('manali');
  document.getElementById('content').innerHTML = `
    <h2>Manali</h2>
    <div class="intro">
      Manali, nestled in Himachal Pradesh’s mountains, is celebrated for its snow-capped peaks, adventure sports, and tranquil valleys.
      A year-round paradise for nature lovers, trekkers, and honeymooners!
    </div>
    <div class="place-section">
      <h3>Must-Visit Places:</h3>
      <ul>
        <li>Hadimba Devi Temple</li>
        <li>Solang Valley</li>
        <li>Rohtang Pass</li>
        <li>Old Manali Bazaar</li>
        <li>Vashist Hot Water Springs</li>
      </ul>
    </div>
    <div class="place-section">
      <h3>Places to Stay:</h3>
      <ul>
        <li>The Himalayan</li>
        <li>Apple Country Resort</li>
        <li>Shobla Pine Royale</li>
        <li>Hostel: Zostel, The Lost Tribe</li>
        <li>Many homestays in Old Manali</li>
      </ul>
    </div>
    <div class="place-section">
      <h3>Photos</h3>
      <div class="place-photos">
        <img src="https://discoverkullumanali.in/wp-content/uploads/2015/07/parvati-valley-of-kullu-discover-kullu-manali.jpg" alt="Manali Valley">
        <img src="https://s7ap1.scene7.com/is/image/incredibleindia/hidimba-temple-manali-himachal-pradesh-5-musthead-hero?qlt=82&ts=1726730757462" alt="Hadimba Temple">
        <img src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/b2/79/37/solang-valley-manali.jpg?w=900&h=500&s=1" alt="Solang Valley">
      </div>
    </div>
  `;
}
function loadWeather() {
  setActiveNav('weather');
  document.getElementById('content').innerHTML = `
    <h2>Check Destination Weather</h2>
    <div class="weather-widget">
      <label for="weather-city">Select a place:</label>
      <select id="weather-city">
        <option value="">--Choose a destination--</option>
        <option value="Mysore">Mysore</option>
        <option value="Madikeri">Madikeri</option>
        <option value="Chikkmagaluru">Chikkmagaluru</option>
        <option value="Rameshwaram">Rameshwaram</option>
        <option value="Kanyakumari">Kanyakumari</option>
        <option value="Manali">Manali</option>
      </select>
      <div id="weather-result" class="weather-result"></div>
    </div>
  `;

  // Coordinates for your key destinations
  const cityCoords = {
    Mysore: {lat: 12.2958, lon: 76.6394},
    Madikeri: {lat: 12.4244, lon: 75.7382},
    Chikkmagaluru: {lat: 13.3151, lon: 75.7752},
    Rameshwaram: {lat: 9.2888, lon: 79.3127},
    Kanyakumari: {lat: 8.0883, lon: 77.5385},
    Manali: {lat: 32.2396, lon: 77.1887}
  };

  document.getElementById('weather-city').addEventListener('change', async function() {
    const city = this.value;
    const resultDiv = document.getElementById('weather-result');
    resultDiv.innerHTML = 'Loading...';
    if (cityCoords[city]) {
      const {lat, lon} = cityCoords[city];
      try {
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weathercode,wind_speed_10m&timezone=auto`
        );
        const data = await response.json();
        const now = data.current;
        const icons = {
          0: "☀️ Clear",
          1: "🌤️ Mainly clear",
          2: "⛅ Partly cloudy",
          3: "☁️ Overcast",
          45: "🌫️ Fog",
          48: "🌫️ Depositing rime fog",
          51: "🌦️ Drizzle: Light",
          53: "🌦️ Drizzle: Moderate",
          55: "🌦️ Drizzle: Dense",
          61: "🌧️ Rain: Slight",
          63: "🌧️ Rain: Moderate",
          65: "🌧️ Rain: Heavy",
          71: "❄️ Snow fall: Slight",
          73: "❄️ Snow fall: Moderate",
          75: "❄️ Snow fall: Heavy",
          // Add more Open-Meteo codes if desired…
        };

        resultDiv.innerHTML = `
          <div class="weather-main">
            <div class="icon">${icons[now.weathercode] || "🌈"}</div>
            <div class="weather-info">
              <p><strong>Temperature:</strong> ${now.temperature_2m}&deg;C</p>
              <p><strong>Wind Speed:</strong> ${now.wind_speed_10m} m/s</p>
              <p><strong>Condition:</strong> ${icons[now.weathercode] || "See outside"}</p>
              <p style="font-size:0.93em; color: #888;">*Updated for your selected destination</p>
            </div>
          </div>
        `;
      } catch (err) {
        resultDiv.innerHTML = "Could not load weather. Please try again.";
      }
    } else {
      resultDiv.innerHTML = '';
    }
  });
}

function loadPackages() {
  setActiveNav('packages');
  document.getElementById('content').innerHTML = `
    <h2>Travel Packages & 4-Day Itineraries</h2>
    
    <section class="package">
      <h3>Mysore 4-Day Package</h3>
      <ul>
        <li><strong>Day 1:</strong> <br>
          • Arrive in Mysore.<br>
          • Sightseeing: Chamundi Hill, Karanji Lake, Mysore Zoo.<br>
          • <i>Stay:</i> The Quorum Hotel or Sepoy Grand, Mysore.
        </li>
        <li><strong>Day 2:</strong> <br>
          • Mysore Palace, Railway Museum, St. Philomena’s Cathedral, Brindavan Gardens.<br>
          • <i>Stay:</i> Same hotel.
        </li>
        <li><strong>Day 3:</strong> <br>
          • Day trip: Shivanasamudra Falls, Somnathpur, Gumbaz.<br>
          • <i>Stay:</i> Same hotel.
        </li>
        <li><strong>Day 4:</strong> <br>
          • Optionally visit Jagan Mohan Palace, Sand Museum, or Mysore Markets.<br>
          • Check out and depart.
        </li>
      </ul>
    </section>

    <section class="package">
      <h3>Madikeri (Coorg) 4-Day Package</h3>
      <ul>
        <li><strong>Day 1:</strong> <br>
          • Arrive at Madikeri.<br>
          • Sightseeing: Raja’s Seat, Madikeri Fort, Omkareshwara Temple.<br>
          • <i>Stay:</i> Taj Madikeri Resort & Spa or Coorg Wilderness Resort.
        </li>
        <li><strong>Day 2:</strong> <br>
          • Coffee plantation tour, Abbey Falls, Raja’s Tomb.<br>
          • <i>Stay:</i> Same hotel.
        </li>
        <li><strong>Day 3:</strong> <br>
          • Dubare Elephant Camp, Nisargadhama, Golden Temple (Bylakuppe Tibetan Monastery).<br>
          • <i>Stay:</i> Same hotel.
        </li>
        <li><strong>Day 4:</strong> <br>
          • Bhagamandala, Talacauvery, explore Coorg markets, depart.
        </li>
      </ul>
    </section>

    <section class="package">
      <h3>Chikkmagaluru 4-Day Package</h3>
      <ul>
        <li><strong>Day 1:</strong> <br>
          • Arrive and visit Mullayanagiri Peak, Siri Cafe statue, MG Park.<br>
          • <i>Stay:</i> The Serai Chikmagalur or Trivik Hotels.
        </li>
        <li><strong>Day 2:</strong> <br>
          • Hebbe Falls, Baba Budangiri, Jhari/Baba Budan Waterfalls.<br>
          • <i>Stay:</i> Same hotel or a coffee estate homestay.
        </li>
        <li><strong>Day 3:</strong> <br>
          • Kemmanagundi, Manikyadhara Falls, Kallathigiri Falls.<br>
          • <i>Stay:</i> Same hotel.
        </li>
        <li><strong>Day 4:</strong> <br>
          • Belur, Halebidu temple visit. Local shopping and depart.
        </li>
      </ul>
    </section>

    <section class="package">
      <h3>Rameshwaram 4-Day Package</h3>
      <ul>
        <li><strong>Day 1:</strong> <br>
          • Arrive, check-in, tour Ramanathaswamy Temple, Agni Theertham.<br>
          • <i>Stay:</i> Daiwik Hotels or Hotel Ashoka, Rameswaram.
        </li>
        <li><strong>Day 2:</strong> <br>
          • Visit Pamban Bridge, Gandhamadhana Parvatham, Panchmukhi Hanuman Temple.<br>
          • <i>Stay:</i> Same hotel.
        </li>
        <li><strong>Day 3:</strong> <br>
          • Dhanushkodi (beach & ruins), Adam’s Bridge, explore local food.<br>
          • <i>Stay:</i> Same hotel.
        </li>
        <li><strong>Day 4:</strong> <br>
          • Lakshmana Tirtham, local shopping, check out, and depart.
        </li>
      </ul>
    </section>

    <section class="package">
      <h3>Kanyakumari 4-Day Package</h3>
      <ul>
        <li><strong>Day 1:</strong> <br>
          • Arrive and explore Kanyakumari Beach, Gandhi Mandapam, Sunset Point.<br>
          • <i>Stay:</i> Sparsa Resort or Hotel Pioneer Grand Palace.
        </li>
        <li><strong>Day 2:</strong> <br>
          • Vivekananda Rock Memorial, Thiruvalluvar Statue, Kanyakumari Temple.<br>
          • <i>Stay:</i> Same hotel.
        </li>
        <li><strong>Day 3:</strong> <br>
          • Morning at hidden beaches (Sanguthurai), Mayapuri Wonder Wax Museum.<br>
          • <i>Stay:</i> Same hotel, enjoy local seafood and shops.
        </li>
        <li><strong>Day 4:</strong> <br>
          • Explore local markets, watch sunrise, check out, depart.
        </li>
      </ul>
    </section>

    <section class="package">
      <h3>Manali 4-Day Package</h3>
      <ul>
        <li><strong>Day 1:</strong> <br>
          • Arrive, settle in, Hadimba Devi Temple, Tibetan Monastery, Mall Road.<br>
          • <i>Stay:</i> The Himalayan or Snow Valley Resorts.
        </li>
        <li><strong>Day 2:</strong> <br>
          • Solang Valley, Rohtang Pass (permit needed), adventure activities.<br>
          • <i>Stay:</i> Same hotel.
        </li>
        <li><strong>Day 3:</strong> <br>
          • Vashisht Hot Springs, Manu Temple, Old Manali cafes, local market.<br>
          • <i>Stay:</i> Same hotel.
        </li>
        <li><strong>Day 4:</strong> <br>
          • Jogini Falls, art galleries, check out, and depart.
        </li>
      </ul>
    </section>
    `;
}

function loadAbout() {
  setActiveNav('about');
  document.getElementById('content').innerHTML = `
    <h2>About Us</h2>
    <div class="intro">
      <p>
        <strong>Our Passion:</strong><br>
        At <b>Travel Explorer</b>, travel is more than sightseeing—it's a way of life. Our journey began with countless adventures across India, igniting a passion for exploring new places, connecting with cultures, and seeking unique experiences that inspire and transform.
      </p>
      <p>
        <strong>Our Mission:</strong><br>
        We believe every trip can be life-changing. Our mission is to help you discover breathtaking destinations, hidden gems, and vibrant communities—making your journeys memorable, meaningful, and hassle-free.
      </p>
      <p>
        <strong>About Our Company:</strong><br>
        Founded by travel enthusiasts, <b>Travel Explorer</b> curates information, guides, and tips for must-see places, comfortable stays, and photogenic spots across India. Our team is committed to building a platform that’s not only beautiful and easy to use, but also filled with authentic recommendations, practical advice, and a community spirit.
      </p>
      <p>
        Whether you’re planning a family vacation, a solo backpacking adventure, or a weekend escape, our website is designed to inspire and guide you at every step of your journey.
      </p>
    </div>
    <div class="place-photos" style="justify-content: flex-start; margin-top:1.5rem;">
      <img src="https://marketplace.canva.com/EAFvvrEdW20/2/0/1600w/canva-blue-and-yellow-illustrative-travel-agency-logo-8fYWV8dFqJw.jpg" alt="Travel Passion" style="border-radius: 50%; margin-right: 28px; width: 120px; height: 120px; object-fit: cover; border: 3px solid #f1c40f;">
      <div>
        <p><strong>Contact us:</strong></p>
        <p>Email: <a href="mailto:hello@travelexplorer.com">hello@travelexplorer.com</a></p>
        <p>Follow us on <a href="https://instagram.com" target="_blank" rel="noopener">Instagram</a> | <a href="https://linkedin.com" target="_blank" rel="noopener">LinkedIn</a></p>
      </div>
    </div>
  `;
}
function loadBooking() {
  setActiveNav('booking');
  document.getElementById('content').innerHTML = `
    <h2>Book Your Trip</h2>
    <form id="booking-form" class="booking-form">
      <label>
        Your Name:<br>
        <input type="text" id="b-name" required>
      </label><br>
      <label>
        Email:<br>
        <input type="email" id="b-email" required>
      </label><br>
      <label>
        Select Destination:<br>
        <select id="b-destination" required>
          <option value="" disabled selected>Select a place</option>
          <option value="Mysore">Mysore (₹2000)</option>
          <option value="Madikeri">Madikeri (₹3500)</option>
          <option value="Chikkmagaluru">Chikkmagaluru (₹3000)</option>
          <option value="Rameshwaram">Rameshwaram (₹4000)</option>
          <option value="Kanyakumari">Kanyakumari (₹4000)</option>
          <option value="Manali">Manali (₹5000)</option>
        </select>
      </label><br>
      <label>
        Date of Arrival:<br>
        <input type="date" id="b-arrival" required>
      </label><br>
      <label>
        Date of Departure:<br>
        <input type="date" id="b-departure" required>
      </label><br>
      <label>
        Number of Guests:<br>
        <input type="number" id="b-guests" min="1" value="1" required>
      </label><br>
      <div id="booking-total" style="margin:12px 0 8px 0; color:#23486b; font-weight:600;"></div><br>
      <button type="submit">Book Now</button>
    </form>
    <div id="booking-success" class="hidden" style="margin-top:1.5rem; color:#2980b9; font-weight:bold;"></div>
    <button id="download-booking" class="hidden" style="margin-top:10px; padding: 10px 20px; background:#f1c40f; border:none; border-radius:8px; cursor:pointer; font-weight:bold;">Download Booking Details</button>
  `;

  const placePrices = {
    "Mysore": 2000,
    "Madikeri": 3500,
    "Chikkmagaluru": 3000,
    "Rameshwaram": 4000,
    "Kanyakumari": 4000,
    "Manali": 5000
  };

  const destinationSelect = document.getElementById('b-destination');
  const guestsInput = document.getElementById('b-guests');
  const totalDiv = document.getElementById('booking-total');
  const downloadBtn = document.getElementById('download-booking');

  function updateTotal() {
    const dest = destinationSelect.value;
    const guests = parseInt(guestsInput.value) || 1;
    if(dest && placePrices[dest]) {
      const pricePerGuest = placePrices[dest];
      const total = pricePerGuest * guests;
      totalDiv.textContent = `Total Price: ₹${pricePerGuest} x ${guests} guest(s) = ₹${total}`;
    } else {
      totalDiv.textContent = "";
    }
  }

  destinationSelect.addEventListener('change', updateTotal);
  guestsInput.addEventListener('input', updateTotal);

  document.getElementById('booking-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('b-name').value.trim();
    const email = document.getElementById('b-email').value.trim();
    const destination = destinationSelect.value;
    const arrival = document.getElementById('b-arrival').value;
    const departure = document.getElementById('b-departure').value;
    const guests = guestsInput.value;

    const pricePerGuest = placePrices[destination];
    const totalPrice = pricePerGuest * guests;

    document.getElementById('booking-form').style.display = 'none';
    totalDiv.textContent = '';

    const successDiv = document.getElementById('booking-success');
    successDiv.classList.remove('hidden');
    successDiv.textContent = "Thank you for booking your trip! We will get in touch with you soon.";

    // Show download button
    downloadBtn.classList.remove('hidden');

    // Prepare booking details text
    const details = `
Travel Booking Confirmation

Name: ${name}
Email: ${email}
Destination: ${destination}
Arrival Date: ${arrival}
Departure Date: ${departure}
Number of Guests: ${guests}
Total Price: ₹${totalPrice}

Thank you for choosing Travel Explorer!
    `.trim();

    // Download button click handler
    downloadBtn.onclick = () => {
      const blob = new Blob([details], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Booking_${destination}_${name.replace(/ /g, "_")}.txt`;
      document.body.appendChild(a);
      a.click();
      URL.revokeObjectURL(url);
      a.remove();
    };
  });
}





// Select "Home" initially as current section after login
function setActiveNav(key) {
  for(const item of navItems)
    item.classList.toggle('active', item.getAttribute('data-place') === key);
}

// Optional: Enter key triggers login
document.getElementById('password').addEventListener('keydown', function(e) {
  if(e.key === "Enter") document.getElementById('login-btn').click();
});
