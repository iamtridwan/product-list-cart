# Product List & Cart App

A modern, responsive web application for browsing desserts and managing a shopping cart, built with Next.js and TypeScript.

## Features

- Browse a selection of desserts with images and details
- Add items to cart and view cart summary
- Confirm orders with a modal dialog
- Responsive design for desktop, tablet, and mobile
- Smooth scroll-to-bottom interaction
- State management using React Context API

## Tech Stack

- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- Context API for state management

## Getting Started

1. **Clone the repository:**
   ```powershell
   git clone https://github.com/iamtridwan/product-list-cart.git
   cd product-list-cart
   ```

2. **Install dependencies:**
   ```powershell
   npm install
   ```

3. **Run the development server:**
   ```powershell
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- `app/` — Main application code
  - `ui/components/` — Reusable UI components (Cart, ImageCard, Modal, etc.)
  - `context/` — App-wide state management
  - `lib/` — Data definitions and placeholder data
  - `fonts/` — Custom fonts
- `public/images/` — Dessert images and icons
- `globals.css` — Global styles

## Customization

- Add or update dessert data in `app/lib/placeholder-data.ts`
- Modify UI components in `app/ui/components/`
- Update global styles in `app/globals.css`

## Troubleshooting

- If you encounter issues with dependencies, try deleting `node_modules` and running `npm install` again.
- For CSS issues, ensure Tailwind CSS is properly configured in `postcss.config.mjs` and `globals.css`.
- If images are not loading, check the paths in `public/images/`.

## Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/your-feature`)
3. Commit your changes
4. Push to your branch and open a Pull Request

Please follow the existing code style and add tests where appropriate.

## Issues & Feedback

If you find a bug or have a feature request, please open an issue on GitHub. For questions, feel free to start a discussion.

## License

This project is licensed under the MIT License.

## Contact

For support or collaboration, reach out via [GitHub Issues](https://github.com/iamtridwan/product-list-cart/issues) or contact [iamtridwan](https://github.com/iamtridwan).

---
Big thanks to the folks at [Frontend Mentor](https://www.frontendmentor.io/home)
Made with ❤️ by [iamtridwan](https://github.com/iamtridwan)
