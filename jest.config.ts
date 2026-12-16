import type { Config } from "jest";
import nextJest from "next/jest.js";

const createJestConfig = nextJest({
  // Loads next.config.ts and .env files into the test environment.
  dir: "./",
});

const customJestConfig: Config = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
};

const ESM_PACKAGES = ["@ant-design", "antd", "@rc-component", "rc-[^/]+"];

export default async function jestConfig(): Promise<Config> {
  const config = await createJestConfig(customJestConfig)();
  return {
    ...config,
    transformIgnorePatterns: [
      `/node_modules/(?!(${ESM_PACKAGES.join("|")})/)`,
      String.raw`^.+\.module\.(css|sass|scss)$`,
    ],
  };
}
