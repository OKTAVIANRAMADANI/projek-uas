/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['ultima-ui', 'styled-danz-ui'],
  compiler: {
    styledComponents: true,
  },
};

export default nextConfig;
