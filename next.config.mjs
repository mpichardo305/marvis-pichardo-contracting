let userConfig = undefined;
try {
  userConfig = await import('./v0-user-next.config');
  console.log('User config loaded:', userConfig);
} catch (e) {
  console.log('No user config found or failed to load.');
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    // Hub and service URLs retired in the 2026-12 keyword re-architecture.
    // These are live and present in the submitted sitemap, so they must 301, never 404.
    const moved = [
      ['/kitchen-and-bath-remodeling', '/kitchen-remodeling'],
      ['/flooring-installation', '/flooring'],
      ['/aging-in-place-contractor', '/bathroom-remodeling'],
      ['/home-repairs-and-finishes', '/painting-and-drywall'],
      ['/windows-electrical-plumbing', '/plumbing-and-electrical'],
      ['/services/vinyl-laminate-flooring', '/services/luxury-vinyl-plank'],
      ['/services/hurricane-impact-windows-doors', '/services/impact-windows'],
      ['/services/closets-built-in-storage', '/services/closet-organizer'],
      ['/services/pool-bath-outdoor-shower', '/services/pool-bath'],
    ];
    return moved.map(([source, destination]) => ({ source, destination, permanent: true }));
  },

  experimental: {
    webpackBuildWorker: true,
    parallelServerBuildTraces: true,
    parallelServerCompiles: true,
  },
};

function mergeConfig(baseConfig, userConfig) {
  if (!userConfig) {
    return baseConfig;
  }

  for (const key in userConfig) {
    if (typeof baseConfig[key] === 'object' && !Array.isArray(baseConfig[key])) {
      baseConfig[key] = {
        ...baseConfig[key],
        ...userConfig[key],
      };
    } else {
      baseConfig[key] = userConfig[key];
    }
  }

  return baseConfig;
}

const mergedConfig = mergeConfig(nextConfig, userConfig);
export default mergedConfig;