/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#0f172a', // Slate 900
                    light: '#1e293b',   // Slate 800
                    dark: '#020617',    // Slate 950
                },
                accent: {
                    DEFAULT: '#0ea5e9', // Sky 500
                    hover: '#0284c7',   // Sky 600
                    teal: '#64ffda',
                    purple: '#a855f7',
                    blue: '#3b82f6',
                },
                // Custom palette from design
                navy: {
                    900: '#0a192f',
                    800: '#112240',
                    700: '#233554',
                },
                teal: {
                    300: '#64ffda',
                    400: '#20c20e', // Adjusted for contrast if needed, or stick to design
                }
            },
            fontFamily: {
                sans: ['Poppins', 'sans-serif'],
                display: ['Outfit', 'sans-serif'],
            },
            animation: {
                'gradient': 'gradient 8s linear infinite',
                'float': 'float 6s ease-in-out infinite',
                'glow': 'glow 2s ease-in-out infinite alternate',
            },
            keyframes: {
                gradient: {
                    '0%, 100%': {
                        'background-size': '200% 200%',
                        'background-position': 'left center'
                    },
                    '50%': {
                        'background-size': '200% 200%',
                        'background-position': 'right center'
                    },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                glow: {
                    '0%': { 'box-shadow': '0 0 5px rgba(168, 85, 247, 0.5), 0 0 10px rgba(168, 85, 247, 0.3)' },
                    '100%': { 'box-shadow': '0 0 20px rgba(168, 85, 247, 0.8), 0 0 30px rgba(168, 85, 247, 0.5)' },
                },
            },
            backdropBlur: {
                xs: '2px',
            }
        },
    },
    plugins: [],
}
