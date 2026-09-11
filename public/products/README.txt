Product photography goes here.

1. Save each shot as a 1200x900 (4:3) JPEG or WebP, e.g. chocolate-walnut.jpg
2. In lib/products.ts, add   image: "/products/chocolate-walnut.jpg"
   to the matching product.

Until a product has an image, its card renders a gradient built from the
`swatch` colours in lib/products.ts — so nothing ever shows a broken image.
