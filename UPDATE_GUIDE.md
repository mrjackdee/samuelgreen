# Website Update Guide

This guide is written for someone who does not normally edit code.

## The Two Most Important Folders

Most text is in:

```text
src/data/site.ts
```

Most images are in:

```text
public/images/optimized/
```

Original downloaded photos are saved in:

```text
public/images/source/
```

## Before You Change Anything

1. Open the website folder on your computer.
2. Open `src/data/site.ts`.
3. Make one small change at a time.
4. Save the file.
5. Preview the site before publishing.

If you are using GitHub in a browser:

1. Go to the website repository on GitHub.
2. Click the file you want to edit.
3. Click the pencil icon.
4. Make your change.
5. Scroll down and click **Commit changes**.

“Commit” means “save this change to the website project history.”

## How To Preview Changes

If you are working on your computer:

1. Open a terminal in the website folder.
2. Type `npm install` if this is your first time.
3. Type `npm run dev`.
4. Open the local website address shown in the terminal, usually `http://localhost:4321`.
5. Check the page you changed.

If the site is hosted on Vercel:

1. Push or save the change to GitHub.
2. Vercel will create a preview automatically.
3. Open the preview link in Vercel.
4. If it looks good, publish or merge the change.

## Common Updates

### Change Homepage Text

1. Open `src/data/site.ts`.
2. Find `home`.
3. Change the words inside the quotation marks.
4. Do not remove the quotation marks.
5. Save and preview.

### Replace an Image

1. Add the new image to `public/images/source/`.
2. Use a simple file name, such as `new-headshot.jpg`.
3. Open `scripts/optimize-images.mjs`.
4. Add or update the image entry.
5. Run `npm run optimize:images`.
6. Open `src/data/site.ts`.
7. Update the image path to the new file in `public/images/optimized/`.
8. Save and preview.

### Update Contact Information

1. Open `src/data/site.ts`.
2. Find `email`, `bookingUrl`, `location`, or `social`.
3. Replace the old information with the new information.
4. Save and preview the Contact and Schedule pages.

### Change the Booking Calendar Link

1. Open `src/data/site.ts`.
2. Find `bookingUrl`.
3. Replace the web address inside the quotation marks with the correct booking calendar link.
4. Keep the quotation marks.
5. Save the file.
6. Preview the Home, Contact, and Schedule pages.
7. Click the scheduling buttons to make sure the booking calendar opens.

### Update Navigation Links

1. Open `src/data/site.ts`.
2. Find `nav`.
3. Each navigation item has a `label` and an `href`.
4. Change the `label` to change the words visitors see.
5. Change the `href` to change where the link goes.
6. Save and preview on desktop and mobile.

### Add a New Service

1. Open `src/data/site.ts`.
2. Find `services`.
3. Copy one full service block from `{` to `}`.
4. Paste it after the last service block.
5. Change the title, summary, image, and outcome list.
6. Save and preview the Services page.

### Add a Writing Item

1. Open `src/data/site.ts`.
2. Find `blog`.
3. Copy one full blog item from `{` to `}`.
4. Paste it after the last blog item.
5. Change the title, date, image, excerpt, and URL.
6. Save and preview the Writing page.

### Update Testimonials or Featured Engagements

1. Open `src/data/site.ts`.
2. Find `testimonials` to update quotes.
3. Find `engagements` to update featured work examples.
4. Edit only the words inside quotation marks.
5. Save and preview the Home page.

### Undo a Mistake

If you are editing on GitHub:

1. Open the repository on GitHub.
2. Click **History** on the file you changed.
3. Open the earlier version.
4. Copy the old text back into the current file.
5. Click **Commit changes**.

If you are editing on your computer:

1. If you have not saved yet, close the file without saving.
2. If you saved and use Git, run `git status` to see changed files.
3. Ask a technical helper to restore the previous version before publishing.

## Publishing To GitHub

If this folder is not already on GitHub:

1. Create a new GitHub repository.
2. Upload all files in this website folder.
3. Do not upload `node_modules` or `dist`.
4. Commit the upload.

If the folder is already connected to GitHub:

1. Save your changes.
2. Commit the changes.
3. Push the changes to GitHub.
4. Wait for the hosting platform to rebuild the site.

## Publishing With Vercel

1. Log in to Vercel.
2. Click **Add New Project**.
3. Choose the GitHub repository.
4. Keep the default Astro build settings.
5. Click **Deploy**.
6. Add the custom domain in Vercel project settings.

Plain-English note: Vercel watches GitHub. When GitHub changes, Vercel rebuilds and publishes the website.
