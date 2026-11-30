import { defineConfig } from 'vite';
import plugin from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(
{
    plugins : [plugin()],
    server  :
    {
        port: 49850,
        proxy: {'/api': 'http://localhost:5065'},
    },
})
