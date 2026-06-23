# 🏡 WanderLust

A full-stack accommodation listing platform inspired by Airbnb, built with Node.js, Express, MongoDB, and EJS. Users can explore destinations, create and manage listings, upload images, view locations on interactive maps, and share reviews.

## 🌐 Live Demo

https://wanderlust-n6fq.onrender.com

---

## ✨ Features

### User Authentication

* Secure user registration and login
* Session-based authentication using Passport.js
* Authorization for protected actions

### Listing Management

* Create, edit, and delete listings
* Upload listing images with Cloudinary
* Manage personal listings

### Reviews & Ratings

* Add reviews and ratings to listings
* Delete reviews
* Review ownership validation

### Maps & Geolocation

* Convert locations into coordinates using Mapbox Geocoding
* Interactive maps for every listing
* Automatic location mapping

### Validation & Error Handling

* Client-side validation
* Server-side validation using Joi
* Centralized error handling middleware
* Flash messages for user feedback

### Deployment

* MongoDB Atlas for cloud database
* Cloudinary for image storage
* Render for hosting

---

## 🛠️ Tech Stack

### Frontend

* EJS
* HTML5
* CSS3
* Bootstrap

### Backend

* Node.js
* Express.js

### Database

* MongoDB Atlas
* Mongoose

### Authentication & Sessions

* Passport.js
* Express Session
* Connect Mongo

### External Services

* Cloudinary
* Mapbox

---

## 📂 Project Structure

```text id="w0cr4q"
WanderLust
│
├── controllers/
│   ├── listings.js
│   ├── reviews.js
│   └── users.js
│
├── models/
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── routes/
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── middleware/
│   └── middleware.js
│
├── utils/
│   ├── expressError.js
│   └── wrapAsync.js
│
├── cloudConfig/
│   └── cloudConfig.js
│
├── init/
│   ├── data.js
│   └── index.js
│
├── public/
│   ├── css/
│   ├── js/
│   └── assets/
│
├── views/
│   ├── includes/
│   ├── layouts/
│   ├── listings/
│   ├── users/
│   └── error.ejs
│
├── app.js
├── package.json
└── .env
```

---

## 🏗️ Architecture

The project follows the MVC (Model-View-Controller) architecture.

```text id="v4nkgm"
Routes
  ↓
Controllers
  ↓
Models (MongoDB)
  ↓
Views (EJS)
```

### Database Relationships

```text id="g0d3t4"
User
 ├── Listings
 └── Reviews

Listing
 └── Reviews
```

---

## 🚀 Getting Started

### Clone the repository

```bash id="f6r0i3"
git clone https://github.com/UjjawalSharma11/WanderLust.git
cd WanderLust
```

### Install dependencies

```bash id="f8qfl4"
npm install
```

### Configure environment variables

Create a `.env` file and add:

```env id="ot94ul"
ATLASDB_URL=
MAP_TOKEN=
CLOUD_NAME=
CLOUD_API_KEY=
CLOUD_API_SECRET=
SECRET=
```

### Run the application

```bash id="z6a4gx"
npm start
```

---

## 📚 Key Learning Outcomes

Through this project, I gained practical experience with:

* RESTful routing
* MVC architecture
* Authentication and authorization
* Session management
* MongoDB relationships
* Cloudinary integration
* Mapbox geocoding
* Data validation
* Production deployment with Render
* MongoDB Atlas migration

---

## 🔮 Future Improvements

* Category-based filtering
* Advanced search functionality
* Multiple image uploads
* Booking and reservation system
* User profile dashboard

---

## 👨‍💻 Author

**Ujjawal Sharma**
