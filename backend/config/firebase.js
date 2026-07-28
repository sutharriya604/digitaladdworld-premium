// config/firebase.js
// Initializes the Firebase Admin SDK once and exports the Firestore + Auth handles.
//
// Locally: run `gcloud auth application-default login`, or point
// GOOGLE_APPLICATION_CREDENTIALS at a service-account JSON file, so that
// admin.credential.applicationDefault() can resolve credentials.
const admin = require('firebase-admin')

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.applicationDefault(),
    databaseURL:
      process.env.FIREBASE_DATABASE_URL ||
      'https://digitalmarketingwebsite-cf2de-default-rtdb.firebaseio.com',
  })
}

const db = admin.firestore()
const auth = admin.auth()

module.exports = { admin, db, auth }
