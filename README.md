# Car Rental

A car rental website built as a learning project with HTML, Tailwind CSS, JavaScript and Firebase (Auth, Firestore and image storage).

## Status

The page layouts are finished. Functionality is being added one feature at a time.

**Done**
- Seven page layouts: home, vehicles, vehicle details, about us, contact us, login and sign up
- Styling with Tailwind CSS
- User authentication: sign up, log in and log out with email and password
- User profile saved to Firestore when someone signs up
- Navbar that changes with the sign-in state
- Cars loaded from Firestore on the home, vehicles and details pages


**Planned**
- Listing cars from Firestore
- Admin page to add cars, with image upload
- Booking and a "My bookings" page
- Search and filters
- Responsive layouts for tablet and mobile
- Possible extras: Google sign-in, forgot password, cancel booking
- Listing cars from Firestore

## Run locally

You need [Node.js](https://nodejs.org) installed.

```
git clone https://github.com/Telegon6/Car-Rental.git
cd Car-Rental
npm install
```

The pages use JavaScript modules, so they must be served over http and not opened as plain files. Use a local server from the project root, for example:

- the VS Code **Live Server** extension: open the project root folder (not `src/`), right-click `src/index.html` and choose "Open with Live Server" (or press Alt+L, then Alt+O), or
- `npx serve`, then open `/src/index.html` on the address it prints.

If you change Tailwind classes, run `npm run dev` in a second terminal to rebuild `src/output.css`. The compiled file is committed, so this is only needed when you change the styling.

## Firebase

The app uses a Firebase project for authentication and the database. The web config in `script/firebase.js` is public by design. Access to the data is controlled by Firestore security rules, not by hiding that config.

## Project structure

- `src/` – the HTML pages and the Tailwind input and output CSS
- `script/` – the JavaScript modules (Firebase setup, sign up, login, navbar, car list and car details)
- `multimedia/` – logos, icons and images

## Credits

- **Layout:** based on a free design by Figma.guru, which I modified by adjusting and duplicating components.
- **Booking form:** the look is from the original design. Making it work is my part, and it is in progress.
- **Login and sign-up pages, the navbar sign-in strip and all Firebase code:** added by me.
- **Seat icon:** from SVG Repo.

Developed by Samuel.
