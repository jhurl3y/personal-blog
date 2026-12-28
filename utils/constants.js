export const URL = "https://d3sh7ah1ts7yf7.cloudfront.net/blog";

const cape = ["first_image.webp", "four.jpg", "five.jpg"].map((file, i) =>
  i === 0
    ? "https://www.jameshurley.ie/static/assets/images/" + file
    : "https://hurley-site-images.s3-eu-west-1.amazonaws.com/minified_new/desktop/" +
      file,
);
export const ALBUMS = [
  {
    slug: "life-lately",
    title: "Life Lately",
    folder: "life_lately",
    imageCount: 10,
  },
  {
    slug: "lima",
    title: "Lima, Peru",
    folder: "lima",
    cover: 34,
    imageCount: 81,
  },
  {
    slug: "bolivia",
    title: "Bolivia",
    folder: "bolivia",
    story: "bolivia",
    cover: 109,
    imageCount: 454,
  },
  {
    slug: "salkantay",
    title: "Salkantay Trek, Peru",
    folder: "salkantay",
    story: "salkantay",
    cover: 218,
    imageCount: 232,
  },
  {
    slug: "chile-and-argentina",
    title: "Chile & Argentina",
    folder: "chile_and_argentina",
    cover: 69,
    imageCount: 89,
  },
  {
    slug: "new-york",
    title: "NYC",
    folder: "new_york",
    cover: 10,
    imageCount: 200,
  },
  {
    slug: "yosemite",
    title: "Yosemite",
    folder: "yosemite",
    story: "yosemite",
    cover: 61,
    imageCount: 109,
  },
  {
    slug: "dc-and-nashville",
    title: "DC & Nashville",
    folder: "dc_and_nashville",
    cover: 3,
    imageCount: 270,
  },
  {
    slug: "cape-town",
    title: "Cape Town",
    photos: cape,
    descriptions: [
      "Looking out over Table Bay from Table Mountain",
      "Cape Point and the Atlantic",
      "A balcony above the bay on the Cape Peninsula",
    ],
    imageCount: cape.length,
  },
];

export const getAlbum = (slug) => ALBUMS.find((album) => album.slug === slug);
