export interface Product {
  slug: string
  name: string
  shortDescription: string
  description: string
  price: string
  specs: string[]
}

export const PRODUCTS: Product[] = [
  {
    slug: 'everyday-flex',
    name: 'Everyday Flex',
    shortDescription:
      'Lightweight, flexible prosthetic designed for daily use. Water-resistant and easy to maintain.',
    description:
      'The Everyday Flex is our most popular prosthetic, designed for people who need a reliable, comfortable limb for daily activities. Made with medical-grade silicone and a flexible carbon fiber core, it moves naturally with your body. Water-resistant construction means you never have to worry about rain, spills, or bathing.',
    price: '₹24,999',
    specs: [
      'Weight: 320g',
      'Water-resistant (IP67)',
      'Medical-grade silicone liner',
      'Carbon fiber core',
      'Adjustable tension settings',
      'Fitting: 1-2 sessions',
    ],
  },
  {
    slug: 'active-grip',
    name: 'Active Grip',
    shortDescription:
      'High-performance limb for active lifestyles. Enhanced grip strength and range of motion.',
    description:
      'Built for athletes and active individuals, the Active Grip features enhanced grip strength and an extended range of motion. The articulating wrist joint allows natural rotation, while the reinforced frame handles high-impact activities. Ideal for sports, outdoor adventures, and physically demanding work.',
    price: '₹34,999',
    specs: [
      'Weight: 380g',
      'Reinforced titanium frame',
      'Articulating wrist joint',
      'Enhanced grip pads',
      'Sweat-wicking liner',
      'Fitting: 2-3 sessions',
    ],
  },
  {
    slug: 'junior-fit',
    name: 'Junior Fit',
    shortDescription:
      'Growing-child compatible prosthetic with adjustable sizing. Designed for comfort and durability.',
    description:
      'Children grow fast, and their prosthetics should keep up. The Junior Fit features an adjustable sizing system that extends the lifespan of the limb as your child grows. Soft, hypoallergenic materials and a cushioned liner ensure all-day comfort for school, play, and everything in between.',
    price: '₹19,999',
    specs: [
      'Weight: 180g',
      'Adjustable sizing (3 growth stages)',
      'Hypoallergenic materials',
      'Cushioned comfort liner',
      'Shock-absorbing foot base',
      'Fitting: 1-2 sessions',
    ],
  },
  {
    slug: 'custom-pro',
    name: 'Custom Pro',
    shortDescription:
      'Fully personalized prosthetic with 3D-scanned fit and premium materials. Our flagship product.',
    description:
      'Our flagship product, the Custom Pro is built from a 3D scan of your residual limb for a precision fit that feels like it was always part of you. Premium materials, including aerospace-grade aluminum and Italian silicone, combine with handcrafted finishing for a prosthetic that performs and looks exceptional.',
    price: '₹49,999',
    specs: [
      'Weight: 290g',
      '3D-scanned precision fit',
      'Aerospace-grade aluminum frame',
      'Italian medical silicone',
      'Custom color and texture finish',
      'Fitting: 3-4 sessions',
    ],
  },
]
