import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    "antd",
    "@ant-design/icons",
    "@ant-design/cssinjs",
    "@rc-component/trigger",
    "@rc-component/portal",
    "@rc-component/align",
    "@rc-component/motion",
    "@rc-component/util",
  ],
};

export default nextConfig;
