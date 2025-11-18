export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: {
                sans: ['Frutiger-Next-Regular', 'sans-serif'],
                bold: ['Frutiger-Next-Bold', 'sans-serif'],
                serif: ['Georgia', 'serif'],
            },
            colors: {
                // Studio Theme Colors – warm, architectural palette for Carpet Studio
                studio: {
                    primary: '#C0653D',       // terracotta / clay
                    secondary: '#F0E2D2',     // light sand background
                    accent: '#D9A441',        // brass / antique gold
                    muted: '#7C6654',         // warm taupe for text / borders
                    surface: '#1E1B18',       // deep charcoal for hero/nav
                    soft: '#F7F2EC',          // soft off‑white for cards
                    outline: '#B89C84',       // subtle outline / hairlines
                    // Dark mode variants
                    'primary-dark': '#E28B5A',
                    'secondary-dark': '#2B2723',
                    'accent-dark': '#F2C15C',
                },

                // Temporary alias so old `nala-*` classes still work while refactoring
                nala: {
                    primary: '#C0653D',
                    secondary: '#F0E2D2',
                    accent: '#D9A441',
                    light: '#F7F2EC',
                    dark: '#1E1B18',
                    green: '#B89C84',
                    darkgreen: '#7C6654',
                    blue: '#A1B5C9',
                    cream: '#F0E2D2',
                    'primary-dark': '#E28B5A',
                    'secondary-dark': '#2B2723',
                    'accent-dark': '#F2C15C',
                },

                red: {
                    100: '#FFEEEE',
                    600: '#DC0000',
                    700: '#C0102D',
                },
                pink: {
                    50: '#fdf2f8',
                    100: '#fce7f3',
                    200: '#fbcfe8',
                    300: '#f9a8d4',
                    400: '#f472b6',
                    500: '#ec4899',
                    600: '#db2777',
                    700: '#be185d',
                    800: '#9d174d',
                    900: '#831843',
                },
                green: {
                    50: '#f0fdf4',
                    100: '#dcfce7',
                    200: '#bbf7d0',
                    300: '#86efac',
                    400: '#4ade80',
                    500: '#22c55e',
                    600: '#16a34a',
                    700: '#15803d',
                    800: '#166534',
                    900: '#14532d',
                },
            },
            screens: {
                'mobile': '375px',
                'laptop': '1024px',
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-in-out',
                'slide-in': 'slideIn 0.3s ease-out',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideIn: {
                    '0%': { transform: 'translateX(-100%)' },
                    '100%': { transform: 'translateX(0)' },
                },
            },
        },
    },
    plugins: [
        function({ addUtilities }) {
            const newUtilities = {
                '.object-cover': {
                    'object-fit': 'cover',
                },
                '.object-contain': {
                    'object-fit': 'contain',
                },
                '.object-center': {
                    'object-position': 'center',
                },
                '.object-top': {
                    'object-position': 'top',
                },
                '.object-bottom': {
                    'object-position': 'bottom',
                },
                '.line-clamp-3': {
                    'display': '-webkit-box',
                    '-webkit-line-clamp': '3',
                    '-webkit-box-orient': 'vertical',
                    'overflow': 'hidden',
                },
                '.sr-only': {
                    'position': 'absolute',
                    'width': '1px',
                    'height': '1px',
                    'padding': '0',
                    'margin': '-1px',
                    'overflow': 'hidden',
                    'clip': 'rect(0, 0, 0, 0)',
                    'white-space': 'nowrap',
                    'border': '0',
                },
            };
            addUtilities(newUtilities, ['responsive']);
        }
    ],
}