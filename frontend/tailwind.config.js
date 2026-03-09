/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#0f172a",
                card: "#1e293b",
                primary: "#6366f1",
                accent: "#22c55e",
            },
            backdropBlur: {
                xs: '2px',
            }
        },
    },
    plugins: [],
}
