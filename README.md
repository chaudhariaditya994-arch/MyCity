# City Survival – Sangamner Edition 🚀

## Full-stack Emergency Preparedness App for Sangamner, Maharashtra

**Live Demo:** Open `index.html` in browser (frontend works immediately). Full features require XAMPP.

## 📋 Features
- 🗺️ Interactive Google Map (Sangamner 19.57°N, 74.21°E)
- ✅ Interactive 72-hour survival checklist (save with login)
- 🎮 Flood simulation game with scoring
- 👤 User authentication (register/login/dashboard)
- 🌙 Dark mode & responsive design
- 📞 Local emergency contacts
- 📱 Geolocation support
- Local survival guides (floods, fire, power outage, heatwave)

## 🛠️ Tech Stack
- **Frontend:** HTML5, CSS3 (Flexbox/Grid), Vanilla JavaScript
- **Backend:** PHP 8+, MySQL 8+
- **No frameworks** - Pure vanilla code

## 🚀 Quick Setup (XAMPP - 5 minutes)

### 1. Install XAMPP
- Download: [xampp-windows-x64-8.2.12-0-VS16-installer.exe](https://www.apachefriends.org/download.html)
- Install to `C:\xampp`
- **Start Apache & MySQL** from XAMPP Control Panel

### 2. Setup Database
```
# Option A: phpMyAdmin (http://localhost/phpmyadmin)
1. Click "New" → Database name: city_survival → Create
2. Import → Choose database.sql → Go

# Option B: Terminal (c:/xampp/mysql/bin/mysql.exe -u root -p)
mysql -u root < c:/MyCity/database.sql
```

**Demo login:** username: `demo`, password: `password`

### 3. Run Project
```
# Copy project to htdocs (or symlink)
# Open: http://localhost/MyCity/index.html

# Or open directly (frontend only):
start index.html
```

### 4. Test Features
1. **Frontend:** Dark mode toggle, checklist, simulation, map, geolocation
2. **Register/Login** → Dashboard → Save checklist/simulation
3. **Mobile:** Fully responsive

## 🗺️ Local Map Markers (Sangamner)
```
🏥 District Hospital: 19.570, 74.207
🚓 Police Station: Near Main Market
🚒 Fire Station: Near ST Stand
🟢 Safe Zones: Higher ground away from Pravara River
```

## 📱 Directory Structure
```
c:/MyCity/
├── index.html          # Main app
├── css/styles.css      # Responsive + dark mode
├── js/script.js        # All interactivity + AJAX
├── php/                # Backend API
│   ├── config.php      # DB + sessions
│   ├── login.php       # Auth
│   ├── register.php
│   ├── save_data.php   # Checklist/simulation
│   └── fetch_data.php
├── assets/             # Static data
│   └── emergency-contacts.json
├── database.sql        # MySQL schema + demo user
└── README.md
```

## 🔧 Customization
```
# Add Google Maps API (optional, replaces iframe)
1. Get free API key: console.cloud.google.com
2. Replace iframe with JS map in script.js

# Add more simulations/guides
Edit js/script.js arrays

# Deploy to hosting
Upload all files to public_html
Import database.sql to hosting MySQL
Update config.php DB credentials
```

## 🆘 Sangamner Emergency Info
- **Pravara River floods:** Common July-Sep
- **Heatwaves:** March-May (40°C+)
- **Power:** Frequent monsoon outages
- **Contacts:** See app (auto-loaded)

## 📊 Demo User Data
```
Username: demo
Password: password
Email: demo@sangamner.com
```

## 🎉 Next Steps
1. Open `index.html` ✅
2. Test checklist/simulation (no backend needed)
3. Setup XAMPP + DB → Full app ready!

**Built for Sangamner residents - Stay Prepared! 🙏**

---
*Made with ❤️ for Maharashtra emergency preparedness*

