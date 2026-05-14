/** @type {import('next').NextConfig} */
const isGithubPages = process.env.GITHUB_ACTIONS === "true";
const repoName = "WohnWagen";

const nextConfig = {
  output: "export",
  basePath: isGithubPages ? `/${repoName}` : "",
  assetPrefix: isGithubPages ? `/${repoName}/` : "",
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "www.wohnmobile-mittelhessen.de" },
      { protocol: "https", hostname: "wohnmobile-mittelhessen.de" }
    ]
  }
};

export default nextConfig;
