export type FaultId = 'title' | 'robots' | 'heading' | 'image' | 'link';

export interface Fault {
  id: FaultId;
  /** What the inspect button is called for people who can't see the page. */
  target: string;
  /** Words visible inside the button, which its name must start with. */
  visibleText?: string;
  code: string;
  name: string;
  problem: string;
  fix: string;
}

/** Faults planted in the sample page. Each one is common on real websites. */
export const faults: readonly Fault[] = [
  {
    id: 'title',
    target: 'browser tab',
    visibleText: 'Home',
    code: '<title>Home</title>',
    name: 'The title says “Home”',
    problem: 'The title is often the headline people see in search results. “Home” tells them nothing.',
    fix: 'Name the product, the place and the shop: “Indoor Plants in Leeds | Fern Street”.',
  },
  {
    id: 'robots',
    target: 'empty space in the page header',
    visibleText: 'Fern Street',
    code: '<meta name="robots" content="noindex">',
    name: 'Google is told to stay away',
    problem: 'You can’t see this one. A tag left over from testing asks search engines not to list the page at all.',
    fix: 'Remove the tag, then ask for a recrawl in Search Console.',
  },
  {
    id: 'heading',
    target: 'main heading',
    visibleText: 'Welcome to our website',
    code: '<h1>Welcome to our website</h1>',
    name: 'The heading welcomes, but doesn’t explain',
    problem: 'A visitor still doesn’t know what the shop sells, and neither does a search engine.',
    fix: 'Say it plainly: “Indoor plants, delivered in Leeds”.',
  },
  {
    id: 'image',
    target: 'photo',
    code: '<img src="IMG_2041.jpg">',
    name: 'The photo is heavy and nameless',
    problem: 'It has no description, no size, and it came straight from a camera. The page jumps when it finally loads.',
    fix: 'Resize it, set its width and height, and describe it: “Potted fern on a windowsill”.',
  },
  {
    id: 'link',
    target: 'link',
    visibleText: 'We sell indoor plants and deliver across Leeds. To see them, click here',
    code: '<a href="/p?id=83">Click here</a>',
    name: 'The link hides where it goes',
    problem: '“Click here” gives no reason to click, and the address behind it means nothing.',
    fix: 'Link the words that matter, “See all indoor plants”, to a readable address.',
  },
];
