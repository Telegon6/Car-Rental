# Car Rental

A car rental website built as a learning project with HTML, Tailwind CSS, JavaScript and Firebase (Auth, Firestore and image storage).

## Status

The page layouts are finished. Functionality is being added one feature at a time.

**Done**
- Seven page layouts: home, vehicles, vehicle details, about us, contact us, login and sign up
- Styling with Tailwind CSS

**Planned**
- User authentication
- Listing cars from Firestore
- Admin page to add cars, with image upload
- Booking
- Search and filters
- Responsive layouts for tablet and mobile

## Run locally

You need [Node.js](https://nodejs.org) installed.

```
git clone https://github.com/Telegon6/Car-Rental.git
cd Car-Rental
npm install
npm run dev
```

`npm run dev` watches your Tailwind classes and rebuilds `src/output.css`. Open `src/index.html` in your browser to view the site. The compiled `output.css` is committed, so you can also open the pages without running the build.

## Project structure

- `src/` – the HTML pages and the Tailwind input and output CSS
- `multimedia/` – logos, icons and images

## Credits

- **Layout:** based on a free design by Figma.guru, which I modified by adjusting and duplicating components.
- **Booking form:** the look is from the original design. Making it work is my part, and it is in progress.
- **Login and sign-up pages:** added by me.

Developed by Samuel.
