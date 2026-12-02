# Dr. Kowri Pradeep Kumar — Portfolio Website

A responsive, single-page Next.js portfolio for Dr. Kowri Pradeep Kumar, MS Orthopedics. Includes the supplied doctor portrait and JJ Hospital photograph.

## Requirements
- Node.js 20.9 or newer (Node.js 22 LTS recommended)
- npm

## Run locally
1. Extract this ZIP.
2. Open the extracted `dr-pradeep-portfolio` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open http://localhost:3000

To create a production build:

```bash
npm run build
npm start
```

## Deploy to Vercel
1. Create a GitHub repository and upload the contents of this folder.
2. Sign in to https://vercel.com and choose **Add New → Project**.
3. Import the GitHub repository.
4. Keep the detected Next.js settings and click **Deploy**.

No environment variables are required for this site. The phone and email buttons use `tel:` and `mailto:` links. The appointment CTA currently calls the supplied phone number; it is not connected to a booking calendar.

## Update content and photos
- Main page and all sections: `src/app/page.tsx`
- Design and responsive styling: `src/app/globals.css`
- Page title and SEO description: `src/app/layout.tsx`
- Doctor cutout photo: `public/images/doctor-pradeep-cutout.png`
- JJ Hospital photo: `public/images/jj-hospital.png`
- Decorative orthopedic knee illustration: `public/images/knee-anatomy.svg`

Replace photos using the same filenames to keep the image paths working. Update the metadata URL in `src/app/layout.tsx` after you have your live domain.

## Content accuracy notes
The profile uses the information supplied for this project. The fellowship institution and dates were not provided, so they are not stated. Surgical volume is described as approximately 5,000. Please verify all clinical, professional and contact details before publishing.
