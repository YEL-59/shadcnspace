import { createRequire } from 'module';

const require = createRequire(import.meta.url);

/** @type {import('next').NextConfig} */
const nextConfig = {
  
  images: {
    unoptimized: true,
    remotePatterns: [
      
    ],
  },
  
};

export default nextConfig;
