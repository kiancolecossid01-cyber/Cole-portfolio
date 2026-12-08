/**
 * Picture / image configuration for the IT Developer Portfolio.
 * You can set each entry to either:
 *   - an object: { src: "./images/photo.jpg", alt: "Description" }
 *   - or a string: "./images/photo.jpg"
 */
globalThis.portfolioPictures = {
  hero: {
    src: "profile.jpeg",
    alt: "Portrait of the IT student portfolio owner",
  },
  ecotrace: {
    src: "project1.png",
    alt: "EcoTrace garbage collection monitoring dashboard interface",
  },
  
  itequipment: {
    src: "project2.png",
    alt: "IT Equipment Management System web dashboard on laptop",
  },
  
};

if (typeof module !== 'undefined') module.exports = globalThis.portfolioPictures;
