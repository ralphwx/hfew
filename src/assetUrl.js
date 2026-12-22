// Turns a path in public/, such as /images/team/photo.jpg, into its address on the site.
export function assetUrl(path) {
  return import.meta.env.BASE_URL + path.replace(/^\//, '')
}
