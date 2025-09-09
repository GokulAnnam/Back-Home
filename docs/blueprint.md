# **App Name**: Guardian Angel

## Core Features:

- User Authentication: Secure user login using phone number and OTP verification via Firebase Authentication.
- Report Missing Person/Pet: Submit detailed reports including photos, descriptions, and last seen location, uploading images to Firebase Storage.
- View Nearby Alerts: Display a list of missing persons/pets in the user's vicinity. Users will see this in list form as an MVP, and a future map view is desirable.
- Volunteer Zone: Allow users to toggle their volunteer availability and manage their participation in search efforts.
- Face Matching Tool: Leverage AI to match uploaded photos with existing reports of missing people/pets.
- Proximity Notifications: Alert volunteers within a 3km radius of a newly reported missing person/pet.
- Profile Management: Enable users to manage their profile information, privacy settings, and volunteer status.

## Style Guidelines:

- Primary color: Soft blue (#64B5F6) to evoke a sense of trust and security. 
- Background color: Very light blue (#E3F2FD), almost white, for a clean and calming feel.
- Accent color: Warm orange (#FFAB40) to highlight important actions and notifications.
- Body and headline font: 'PT Sans', a humanist sans-serif for its modern, readable qualities.
- Use clear, recognizable icons, preferably filled style, to represent different actions and categories (e.g., report types, settings). Icons should be in the primary or accent color based on context.
- Employ a clean and intuitive layout with consistent spacing and alignment. Use SingleChildScrollView for all core screens to ensure responsiveness across different devices.
- Incorporate subtle animations, such as smooth transitions between screens and loading animations, to enhance user experience without being distracting.