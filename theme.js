
tailwind.config = {

    darkMode: 'media',

    theme: {

        extend: {

            /* Custom Colour Theme */

            colors: {

                canvas: 'var(--canvas)',

                ink: 'var(--ink)',

                accent: 'var(--accent)',

                panel: 'var(--panel)',

                muted: 'var(--muted)',

                border: 'var(--border)',

                card: 'var(--card)',

                janice: {

                    green: '#55DC72',

                    darkGreen: '#006B32',

                    lightGreen: '#E8F5E9',

                    paleGreen: '#F5FBF5',

                    forestGreen: '#031A0D',

                    black: '#0D0D0D',

                    white: '#F5F5F5',

                    blue: '#A9D5F5'

                }

            },

            /* Custom Fonts */

            fontFamily: {

                sans: [
                    'Manrope',
                    'Arial',
                    'sans-serif'
                ],

                display: [
                    'Playfair Display',
                    'Georgia',
                    'serif'
                ],

                pixel: [
                    'Pixelify Sans',
                    'monospace'
                ],

                handwriting: [
                    'Caveat',
                    'cursive'
                ],

                condensed: [
                    'Oswald',
                    'sans-serif'
                ]

            },

            /* Custom Font Sizes */

            fontSize: {

                hero: [
                    'clamp(48px, 7.5vw, 115px)',
                    {
                        lineHeight: '1.1',
                        letterSpacing: '-2px'
                    }
                ],

                'hero-mobile': [
                    'clamp(38px, 8vw, 60px)',
                    {
                        lineHeight: '1.15',
                        letterSpacing: '-1px'
                    }
                ]

            },

            /* Custom Border Radius */

            borderRadius: {

                portfolio: '12px'

            },

            /* Custom Layout Widths */

            maxWidth: {

                portfolio: '1100px',

                hero: '1400px',

                heading: '1200px'

            }

        }

    }

};
