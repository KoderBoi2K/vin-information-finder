# VIN Information Finder

## Project Description

VIN Information Finder is a web application that allows users to search for vehicle information using a 17-character VIN. Users can view vehicle specifications, save vehicles to a database, and view statistics about saved vehicles.

## Target Browsers

- Google Chrome
- Safari
- Microsoft Edge
- Firefox
- Mobile browsers

## Developer Manual

[View Developer Manual](#developer-manual)

### Installation

1. Clone the GitHub repository.
2. Install Node.js.
3. Run `npm install`.
4. Create a `.env` file with the following variables:
   - SUPABASE_URL
   - SUPABASE_KEY
5. Configure a Supabase database with a vehicles table.

### Running the Application

Run `node index.js` in the terminal.

Open `http://localhost:3000` in your browser.

### Testing

- Search for a valid 17-character VIN.
- Save a vehicle to the database.
- Refresh the page to verify saved vehicles.
- Verify that the chart displays saved vehicle statistics.
- Test navigation between all three pages.

### API Endpoints

- GET /api/vin/:vin - Retrieves vehicle information from the NHTSA API.
- GET /api/vehicles - Retrieves saved vehicles from Supabase.
- POST /api/vehicles - Saves a vehicle to Supabase.

### Technologies Used

- HTML, CSS, and JavaScript
- Node.js
- Express
- Supabase
- NHTSA API
- SweetAlert2
- Chart.js
- Vercel

### Known Limitations

- Some VINs may return incomplete vehicle information.
- An internet connection is required.
- Saved vehicles are shared between users.

### Future Development

- Add user accounts.
- Allow users to delete saved vehicles.
- Add vehicle comparison features.
- Improve vehicle search filters.
