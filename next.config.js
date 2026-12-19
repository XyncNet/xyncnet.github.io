/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  output: process.env.OUTPUT,
  trailingSlash: true,
  images: {unoptimized: true},
};
