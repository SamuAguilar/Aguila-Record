// frontend/postcss.config.cjs
// El archivo debe existir y llamarse .cjs

module.exports = {
    plugins: [
        require('tailwindcss'),
        require('autoprefixer'),
    ],
};