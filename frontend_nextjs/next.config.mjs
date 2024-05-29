import path from "path";

const nextConfig = {
  webpack: (config, { isServer }) => {
    config.resolve.alias["@"] = path.resolve("src");

    if (!isServer) {
      config.resolve.fallback = {
        fs: false,
        path: false,
        os: false,
      };
    }

    return config;
  },
};

export default nextConfig;
