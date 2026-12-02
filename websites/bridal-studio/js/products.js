/* ==========================================================================
   MIKKUS | Central Jewellery Catalogue & Collections Data
   Structured for future PHP/MySQL integration.
   Note: All prices are illustrative sample rates until owner-confirmed.
   ========================================================================== */

window.MIKKUS_COLLECTIONS = [
  {
    id: 'royal-bridal',
    name: 'Royal Bridal Collection',
    eyebrow: 'Signature Muhurtham',
    description: 'Heirloom-inspired layered necklaces, jadau chokers, and regal matha pattis crafted for grand wedding ceremonies.',
    image: 'assets/images/bridal/bridal-traditional.jpg',
    occasion: 'Wedding',
    featuredIds: ['mk-001', 'mk-003', 'mk-005']
  },
  {
    id: 'south-indian-traditional',
    name: 'Traditional South Indian Collection',
    eyebrow: 'Sacred Heritage',
    description: 'Classic kasu mala, manga mala, oddiyanam waist belts, and temple jhumkas curated for Kanjeevaram bridal drapes.',
    image: 'assets/images/collections/collection-south-indian.jpg',
    occasion: 'Wedding',
    featuredIds: ['mk-002', 'mk-006', 'mk-008']
  },
  {
    id: 'temple-heritage',
    name: 'Temple Heritage Collection',
    eyebrow: '22K Gold-Toned Craft',
    description: 'Sculpted Lakshmi motifs, Kemp stone accents, and antique-finish temple artistry with timeless devotional grace.',
    image: 'assets/images/jewellery/jewel-temple-haram.jpg',
    occasion: 'Wedding',
    featuredIds: ['mk-001', 'mk-002', 'mk-007']
  },
  {
    id: 'engagement-collection',
    name: 'Engagement Collection',
    eyebrow: 'Luminous Beginnings',
    description: 'Delicate polki chokers, pastel meenakari accents, and radiant stone sets designed for ring ceremonies and sangeet evenings.',
    image: 'assets/images/bridal/bridal-engagement.jpg',
    occasion: 'Engagement',
    featuredIds: ['mk-004', 'mk-010', 'mk-012']
  },
  {
    id: 'reception-collection',
    name: 'Reception Collection',
    eyebrow: 'Evening Glamour',
    description: 'Sculptural diamond-cut and rose-gold statement necklaces tailored for cocktail gowns, lehengas, and evening receptions.',
    image: 'assets/images/bridal/bridal-reception.jpg',
    occasion: 'Reception',
    featuredIds: ['mk-009', 'mk-011', 'mk-006']
  },
  {
    id: 'contemporary-bridal',
    name: 'Contemporary Bridal Collection',
    eyebrow: 'Modern Editorial',
    description: 'Minimalist layered pearls, architectural cuffs, and soft blush-toned polki pieces for the modern understated bride.',
    image: 'assets/images/bridal/bridal-contemporary.jpg',
    occasion: 'Contemporary',
    featuredIds: ['mk-004', 'mk-009', 'mk-012']
  }
];

window.MIKKUS_PRODUCTS = [
  {
    id: 'mk-001',
    name: 'Aaradhya Temple Haram Set',
    category: 'Temple Jewellery',
    collection: 'temple-heritage',
    description: 'An opulent long temple haram paired with a matching Kemp-studded choker and sculpted jhumkas, finished in antique matte gold tones for traditional muhurtham styling.',
    images: [
      'assets/images/jewellery/jewel-temple-haram.jpg',
      'assets/images/jewellery/jewel-kasu-mala.jpg',
      'assets/images/jewellery/jewel-jhumka-pair.jpg'
    ],
    rentalPrice: 4800,
    securityDeposit: 6000,
    rentalDuration: '3 Days (Sample Term)',
    occasion: 'Wedding',
    includedItems: ['Long Temple Haram', 'Kemp Choker', 'Temple Jhumkas', 'Maang Tikka'],
    availabilityStatus: 'Enquiry Required (No live inventory sync)',
    isNew: true,
    featured: true,
    careNotes: 'Keep away from perfume, hairspray, and moisture. Store in the provided velvet box after use.'
  },
  {
    id: 'mk-002',
    name: 'Vaidurya Kasu Mala Ensemble',
    category: 'Antique Jewellery',
    collection: 'south-indian-traditional',
    description: 'Traditional coin-motif kasu mala layered with ruby-toned Kemp cabochons and antique gold-finish detailing, designed to complement silk sarees.',
    images: [
      'assets/images/jewellery/jewel-kasu-mala.jpg',
      'assets/images/jewellery/jewel-temple-haram.jpg'
    ],
    rentalPrice: 4200,
    securityDeposit: 5500,
    rentalDuration: '3 Days (Sample Term)',
    occasion: 'Wedding',
    includedItems: ['Kasu Mala Necklace', 'Antique Studs with Jhumka Drop', 'Vanki Armlet Pair'],
    availabilityStatus: 'Enquiry Required (No live inventory sync)',
    isNew: true,
    featured: true,
    careNotes: 'Wipe gently with a soft dry cloth after wear. Do not apply water or chemical cleaners.'
  },
  {
    id: 'mk-003',
    name: 'Maharani Royal Kundan Choker',
    category: 'Kundan Jewellery',
    collection: 'royal-bridal',
    description: 'Hand-set Kundan bridal choker framed with cascading pearl drops and soft champagne-gold meenakari backing for regal wedding portraits.',
    images: [
      'assets/images/jewellery/jewel-kundan-choker.jpg',
      'assets/images/jewellery/jewel-temple-haram.jpg'
    ],
    rentalPrice: 5200,
    securityDeposit: 7000,
    rentalDuration: '3 Days (Sample Term)',
    occasion: 'Wedding',
    includedItems: ['Kundan Bridal Choker', 'Chandbali Earrings', 'Matha Patti', 'Passa'],
    availabilityStatus: 'Enquiry Required (No live inventory sync)',
    isNew: true,
    featured: true,
    careNotes: 'Handle pearl strands delicately. Wear after bridal makeup and hairstyling are complete.'
  },
  {
    id: 'mk-004',
    name: 'Noor Polki & Rose Pearl Set',
    category: 'Polki Jewellery',
    collection: 'engagement-collection',
    description: 'Uncut-style polki stones set in warm champagne gold with blush-tinted pearl clusters, crafted for engagements and sunlit day ceremonies.',
    images: [
      'assets/images/jewellery/jewel-kundan-choker.jpg',
      'assets/images/jewellery/jewel-jhumka-pair.jpg'
    ],
    rentalPrice: 4500,
    securityDeposit: 6000,
    rentalDuration: '3 Days (Sample Term)',
    occasion: 'Engagement',
    includedItems: ['Polki Collar Necklace', 'Drop Earrings', 'Delicate Maang Tikka'],
    availabilityStatus: 'Enquiry Required (No live inventory sync)',
    isNew: true,
    featured: true,
    careNotes: 'Avoid direct contact with hairspray or setting mist. Store flat in cushioned casing.'
  },
  {
    id: 'mk-005',
    name: 'Rajeshwari Layered Bridal Set',
    category: 'Bridal Necklace Sets',
    collection: 'royal-bridal',
    description: 'A complete multi-tiered bridal necklace suite combining a close-fit collar, mid-length rani haar, and coordinated bridal ornaments.',
    images: [
      'assets/images/bridal/bridal-editorial-1.jpg',
      'assets/images/jewellery/jewel-temple-haram.jpg'
    ],
    rentalPrice: 6500,
    securityDeposit: 8500,
    rentalDuration: '4 Days (Sample Term)',
    occasion: 'Wedding',
    includedItems: ['Collar Choker', 'Rani Haar', 'Bridal Jhumkas', 'Sheeshphool', 'Nath'],
    availabilityStatus: 'Enquiry Required (No live inventory sync)',
    isNew: false,
    featured: true,
    careNotes: 'Return all five pieces in their designated velvet compartments.'
  },
  {
    id: 'mk-006',
    name: 'Kaveri Sculpted Bridal Jhumkas',
    category: 'Earrings',
    collection: 'south-indian-traditional',
    description: 'Statement bell-shaped bridal jhumkas embellished with micro-pearls, Kemp stones, and detachable ear chains (mattal).',
    images: [
      'assets/images/jewellery/jewel-jhumka-pair.jpg',
      'assets/images/jewellery/jewel-kasu-mala.jpg'
    ],
    rentalPrice: 1600,
    securityDeposit: 2500,
    rentalDuration: '3 Days (Sample Term)',
    occasion: 'Wedding',
    includedItems: ['Pair of Bridal Jhumkas', 'Detachable Pearl Mattal Chains'],
    availabilityStatus: 'Enquiry Required (No live inventory sync)',
    isNew: false,
    featured: false,
    careNotes: 'Fasten clasps securely before placing in pouch to prevent tangling of mattal chains.'
  },
  {
    id: 'mk-007',
    name: 'Surya Kemp Bridal Bangles',
    category: 'Bangles',
    collection: 'temple-heritage',
    description: 'Set of four antique gold-finish kada bangles encrusted with deep ruby and emerald-toned Kemp stones.',
    images: [
      'assets/images/jewellery/jewel-temple-haram.jpg',
      'assets/images/jewellery/jewel-kasu-mala.jpg'
    ],
    rentalPrice: 1800,
    securityDeposit: 2500,
    rentalDuration: '3 Days (Sample Term)',
    occasion: 'Wedding',
    includedItems: ['4 Antique Kemp Kada Bangles (Adjustable Screw Clasp)'],
    availabilityStatus: 'Enquiry Required (No live inventory sync)',
    isNew: true,
    featured: false,
    careNotes: 'Open screw clasps gently; do not force bangles over the wrist.'
  },
  {
    id: 'mk-008',
    name: 'Devasena Bridal Oddiyanam & Hair Kit',
    category: 'Bridal Accessories',
    collection: 'south-indian-traditional',
    description: 'Curated South Indian bridal accessories featuring a sculpted temple oddiyanam (waist belt), Rakodi hair ornament, and Jada billai clips.',
    images: [
      'assets/images/collections/collection-south-indian.jpg',
      'assets/images/jewellery/jewel-kasu-mala.jpg'
    ],
    rentalPrice: 2800,
    securityDeposit: 3500,
    rentalDuration: '3 Days (Sample Term)',
    occasion: 'Wedding',
    includedItems: ['Temple Oddiyanam Belt', 'Rakodi Hair Piece', '9-Piece Jada Billai Set'],
    availabilityStatus: 'Enquiry Required (No live inventory sync)',
    isNew: false,
    featured: false,
    careNotes: 'Confirm waist sizing during enquiry for belt chain adjustment.'
  },
  {
    id: 'mk-009',
    name: 'Celeste Reception Statement Suite',
    category: 'Reception Jewellery',
    collection: 'reception-collection',
    description: 'Luminous diamond-cut stones in a graceful cascading silhouette, tailored for evening reception gowns and contemporary sarees.',
    images: [
      'assets/images/bridal/bridal-reception.jpg',
      'assets/images/jewellery/jewel-kundan-choker.jpg'
    ],
    rentalPrice: 4900,
    securityDeposit: 6500,
    rentalDuration: '3 Days (Sample Term)',
    occasion: 'Reception',
    includedItems: ['Statement Layered Necklace', 'Chandelier Earrings', 'Tennis Bracelet'],
    availabilityStatus: 'Enquiry Required (No live inventory sync)',
    isNew: true,
    featured: true,
    careNotes: 'Store flat to preserve flexible link articulation.'
  },
  {
    id: 'mk-010',
    name: 'Ananya Rose-Gold Engagement Set',
    category: 'Engagement Jewellery',
    collection: 'engagement-collection',
    description: 'Refined rose-gold toned necklace with blush-pink tourmaline-style drops and delicate filigree earrings for engagement celebrations.',
    images: [
      'assets/images/bridal/bridal-engagement.jpg',
      'assets/images/bridal/bridal-reception.jpg'
    ],
    rentalPrice: 3600,
    securityDeposit: 4500,
    rentalDuration: '3 Days (Sample Term)',
    occasion: 'Engagement',
    includedItems: ['Rose-Gold Stone Necklace', 'Matching Drop Earrings', 'Statement Ring'],
    availabilityStatus: 'Enquiry Required (No live inventory sync)',
    isNew: true,
    featured: false,
    careNotes: 'Keep away from lotions and perfumes to preserve rose-gold sheen.'
  },
  {
    id: 'mk-011',
    name: 'Tara Emerald-Cut Reception Choker',
    category: 'Reception Jewellery',
    collection: 'reception-collection',
    description: 'Architectural choker featuring emerald-cut crystal stones and a sleek matching ear cuff pair for dramatic evening silhouettes.',
    images: [
      'assets/images/bridal/bridal-contemporary.jpg',
      'assets/images/bridal/bridal-engagement.jpg'
    ],
    rentalPrice: 4400,
    securityDeposit: 5500,
    rentalDuration: '3 Days (Sample Term)',
    occasion: 'Reception',
    includedItems: ['Architectural Choker', 'Drop Ear Cuffs'],
    availabilityStatus: 'Enquiry Required (No live inventory sync)',
    isNew: false,
    featured: false,
    careNotes: 'Use soft microfiber cloth only.'
  },
  {
    id: 'mk-012',
    name: 'Meera Pastel Polki Bridal Set',
    category: 'Engagement Jewellery',
    collection: 'contemporary-bridal',
    description: 'Soft mint and blush meenakari accents paired with uncut-style polki settings for modern day weddings and sangeet functions.',
    images: [
      'assets/images/jewellery/jewel-kundan-choker.jpg',
      'assets/images/jewellery/jewel-jhumka-pair.jpg'
    ],
    rentalPrice: 4100,
    securityDeposit: 5000,
    rentalDuration: '3 Days (Sample Term)',
    occasion: 'Contemporary',
    includedItems: ['Pastel Polki Necklace', 'Jhumka Drops', 'Maang Tikka'],
    availabilityStatus: 'Enquiry Required (No live inventory sync)',
    isNew: true,
    featured: false,
    careNotes: 'Handle meenakari enamel backing with care.'
  }
];

window.MIKKUS_CATEGORIES = [
  'Temple Jewellery',
  'Antique Jewellery',
  'Kundan Jewellery',
  'Polki Jewellery',
  'Bridal Necklace Sets',
  'Earrings',
  'Bangles',
  'Bridal Accessories',
  'Reception Jewellery',
  'Engagement Jewellery'
];
