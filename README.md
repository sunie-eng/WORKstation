about the app
a react app called WORKstation, this app will help connect skilled laborers, eg barber, auto mechanic and those in need of their services. i want you to take example from the bolt app. the core feature of WORKstation should include map integration, real-time gps tracking, laborer-customer matching, in-app chat & calls, service charge calculation, work history, payment integration, laborers dashboard. the app should consist of


App tree 
WORKstation/
│ package.json
│ README.md
│ vite.config.js
│ tailwind.config.cjs
│ postcss.config.cjs
│ index.html
│ .env.example
│
├─ src/
│ ├─ main.jsx
│ ├─ App.jsx
│ ├─ index.css
│ ├─ pages/
│ │ Home.jsx
│ │ Search.jsx
│ │ LaborerProfile.jsx
│ │ Booking.jsx
│ │ ChatPage.jsx
│ │ Dashboard.jsx
│ │ WorkHistory.jsx
│ ├─ components/
│ │ MapView.jsx
│ │ LaborerCard.jsx
│ │ LiveTracker.jsx
│ │ Chat.jsx
│ │ PaymentForm.jsx
│ ├─ lib/
│ api.js
│ socket.js
│ utils.js
│
└─ server/
│ package.json
│ index.js
├─ routes/
│ payments.js
│ match.js
└─ .env.example

//to run back end 
cd server
node index.js

//to run front end
npm run dev