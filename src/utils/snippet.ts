export const HEAD_SNIPPET = [
  '<link rel="icon" href="/favicon.ico" sizes="48x48">',
  '<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">',
  '<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">',
  '<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">',
  '<link rel="manifest" href="/site.webmanifest">',
].join('\n')

export function buildManifest(appName: string, themeColor: string): string {
  const name = appName.trim() || 'My App'
  const icons = [192, 512].map((size) => ({
    src: `/android-chrome-${size}x${size}.png`,
    sizes: `${size}x${size}`,
    type: 'image/png',
  }))

  return JSON.stringify(
    {
      name,
      short_name: name,
      icons,
      theme_color: themeColor,
      background_color: themeColor,
      display: 'standalone',
    },
    null,
    2,
  )
}
