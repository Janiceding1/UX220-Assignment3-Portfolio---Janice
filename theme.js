tailwind.config = {

    darkMode: 'media',

    theme: {

        extend: {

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

                    black: '#0D0D0D',

                    navy: '#031923',

                    blue: '#A9D5F5',

                    white: '#FAFAFA'

                }

            },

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

            borderRadius: {

                portfolio: '12px'

            },

            maxWidth: {

                portfolio: '1100px'

            }

        }

    }

};
