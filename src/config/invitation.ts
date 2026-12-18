/**
 * Customize every wedding detail here.
 * All text, timings, venue info, and Google Maps link update automatically.
 */
export interface CeremonyEvent {
  name: string;
  day: string;
  time: string;
}

export interface InvitationData {
  invocationSanskrit: string;
  invocationSub: string;
  heroTitle: string;
  heroPrompt: string;
  welcomingFamily: {
    eyebrow: string;
    heading: string;
    hosts: string;
    message: string;
  };
  couple: {
    eyebrow: string;
    brideName: string;
    brideParents: string;
    groomName: string;
    groomParents: string;
    blessingVerse: string;
  };
  dateTime: {
    eyebrow: string;
    heading: string;
    primaryDate: string;
    hinduTithi: string;
    muhuratTime: string;
    events: CeremonyEvent[];
  };
  venue: {
    eyebrow: string;
    name: string;
    hall: string;
    addressLines: string[];
    hospitalityNote: string;
  };
  specialThanks: {
    eyebrow: string;
    heading: string;
    message: string;
    signedBy: string;
  };
  directions: {
    eyebrow: string;
    heading: string;
    landmarkHint: string;
    buttonLabel: string;
    copyLabel: string;
    copiedLabel: string;
    /** Touching the map button opens this exact Google Maps URL */
    googleMapsUrl: string;
    addressText: string;
  };
}

export const INVITATION: InvitationData = {
  invocationSanskrit: '॥ श्री गणेशाय नमः ॥',
  invocationSub: 'Shubha Vivaha Patrika',
  heroTitle: 'A Sacred Union',
  heroPrompt: 'Scroll gently to unfold the invitation',

  welcomingFamily: {
    eyebrow: 'With Blessings of Elders',
    heading: 'Warmly Welcoming You',
    hosts: 'Smt. Lakshmi Devi & Sri Raghavendra Sharma\nalong with the Sharma & Iyer Families',
    message:
      'With hearts filled with joy and gratitude to the Almighty, our families cordially invite you and your loved ones to grace the auspicious wedding celebration.',
  },

  couple: {
    eyebrow: 'Two Souls, One Sacred Bond',
    brideName: 'Ananya',
    brideParents: 'Daughter of Smt. Meenakshi & Sri Venkatesh Iyer',
    groomName: 'Karthik',
    groomParents: 'Son of Smt. Lakshmi Devi & Sri Raghavendra Sharma',
    blessingVerse: 'मांगल्य तन्तुनानेन मम जीवन हेतुना — Bound in Dharma, Love & Light',
  },

  dateTime: {
    eyebrow: 'Shubh Muhurat',
    heading: 'Auspicious Date & Timings',
    primaryDate: 'Sunday, 14 February 2027',
    hinduTithi: 'Magha Shukla Ashtami • Vrishabha Lagna',
    muhuratTime: 'Muhurat: 9:35 AM – 10:45 AM',
    events: [
      { name: 'Haldi & Mangala Snanam', day: 'Sat, 13 Feb', time: '9:30 AM' },
      { name: 'Mehendi & Sangeet', day: 'Sat, 13 Feb', time: '6:30 PM' },
      { name: 'Kashi Yatra & Muhurat', day: 'Sun, 14 Feb', time: '9:35 AM' },
      { name: 'Wedding Feast (Bhojanam)', day: 'Sun, 14 Feb', time: '12:15 PM' },
    ],
  },

  venue: {
    eyebrow: 'The Mandapam',
    name: 'Sri Padmavathi Kalyana Mandapam',
    hall: 'Swarna Gopuram Courtyard',
    addressLines: [
      '42 Temple Garden Avenue, Jayanagar 4th Block',
      'Bengaluru, Karnataka 560011',
    ],
    hospitalityNote: 'Traditional Indian attire welcomed • Valet parking available at East Gate',
  },

  specialThanks: {
    eyebrow: 'Heartfelt Gratitude',
    heading: 'Special Thanks',
    message:
      'Our deepest thanks to our grandparents, aunts, uncles, cousins, and cherished friends whose prayers, blessings, and tireless love have brought this auspicious day to life. Your presence is the finest blessing we could ask for.',
    signedBy: 'With Love — The Sharma & Iyer Families',
  },

  directions: {
    eyebrow: 'Join Us There',
    heading: 'Venue Directions',
    landmarkHint: 'Opposite Sri Vinayaka Temple Courtyard • Easy access via Ring Road',
    buttonLabel: 'Open in Google Maps',
    copyLabel: 'Copy Address',
    copiedLabel: 'Address Copied',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Sri+Padmavathi+Kalyana+Mandapam+Jayanagar+Bengaluru',
    addressText:
      'Sri Padmavathi Kalyana Mandapam, 42 Temple Garden Avenue, Jayanagar 4th Block, Bengaluru 560011',
  },
};
