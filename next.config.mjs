const isGitHubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGitHubPages
  ? process.env.NEXT_PUBLIC_BASE_PATH || "/zhang-wenrui-portfolio"
  : "";

export default {
  ...(isGitHubPages ? { output: "export", basePath, assetPrefix: basePath } : {}),
  trailingSlash: isGitHubPages,
};
