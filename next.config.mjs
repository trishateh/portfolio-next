/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // An old project page that TrueKredit OS took the place of.
      { source: "/projects/kredit-my", destination: "/projects/truekredit-os", permanent: true },
    ];
  },
};

export default nextConfig;
