/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  compiler: {
    styledComponents: true, // 이 부분을 꼭 추가해야 합니다!
  },
};

export default nextConfig;
