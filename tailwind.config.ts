import type { Config } from 'tailwindcss'
import preset from './src/design/tailwind.preset'

export default {
  presets: [preset],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
} satisfies Config
