/**
 * NEWGEN School - Inline Lottie JSON animatsiyalari
 * Tashqi tarmoqqa bog'lanmasdan 100% oflayn rejimda ishlaydi.
 */

// 1. IoT & Radar Pulse animatsiyasi
export const iotRadarAnimation = {
  v: '5.7.4',
  fr: 30,
  ip: 0,
  op: 60,
  w: 100,
  h: 100,
  nm: 'IoTRadar',
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'OuterPulse',
      sr: 1,
      ks: {
        o: { a: 1, k: [{ t: 0, s: [85] }, { t: 59, s: [0] }] },
        s: { a: 1, k: [{ t: 0, s: [30, 30, 100] }, { t: 59, s: [100, 100, 100] }] },
        p: { a: 0, k: [50, 50, 0] }
      },
      shapes: [
        {
          ty: 'el',
          s: { a: 0, k: [84, 84] },
          p: { a: 0, k: [0, 0] },
          nm: 'Ring'
        },
        {
          ty: 'st',
          c: { a: 0, k: [0.06, 0.72, 0.5, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 5 },
          nm: 'Stroke'
        }
      ],
      ip: 0,
      op: 60,
      st: 0
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: 'InnerCore',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        s: { a: 1, k: [{ t: 0, s: [90, 90, 100] }, { t: 30, s: [110, 110, 100] }, { t: 59, s: [90, 90, 100] }] },
        p: { a: 0, k: [50, 50, 0] }
      },
      shapes: [
        {
          ty: 'el',
          s: { a: 0, k: [28, 28] },
          p: { a: 0, k: [0, 0] },
          nm: 'Dot'
        },
        {
          ty: 'fl',
          c: { a: 0, k: [0.49, 0.23, 0.93, 1] },
          o: { a: 0, k: 100 },
          nm: 'Fill'
        }
      ],
      ip: 0,
      op: 60,
      st: 0
    }
  ]
};

// 2. Eco-Tree / Yashil energiya animatsiyasi
export const ecoPulseAnimation = {
  v: '5.7.4',
  fr: 30,
  ip: 0,
  op: 60,
  w: 100,
  h: 100,
  nm: 'EcoPulse',
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'EcoHalo',
      sr: 1,
      ks: {
        o: { a: 1, k: [{ t: 0, s: [75] }, { t: 59, s: [0] }] },
        s: { a: 1, k: [{ t: 0, s: [45, 45, 100] }, { t: 59, s: [105, 105, 100] }] },
        p: { a: 0, k: [50, 50, 0] }
      },
      shapes: [
        {
          ty: 'el',
          s: { a: 0, k: [76, 76] },
          p: { a: 0, k: [0, 0] },
          nm: 'EcoRing'
        },
        {
          ty: 'fl',
          c: { a: 0, k: [0.13, 0.77, 0.37, 1] },
          o: { a: 0, k: 35 },
          nm: 'Fill'
        }
      ],
      ip: 0,
      op: 60,
      st: 0
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: 'EcoCore',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 1, k: [{ t: 0, s: [0] }, { t: 30, s: [12] }, { t: 59, s: [0] }] },
        p: { a: 0, k: [50, 50, 0] }
      },
      shapes: [
        {
          ty: 'rc',
          s: { a: 0, k: [36, 36] },
          p: { a: 0, k: [0, 0] },
          r: { a: 0, k: 12 },
          nm: 'LeafBox'
        },
        {
          ty: 'fl',
          c: { a: 0, k: [0.06, 0.72, 0.5, 1] },
          o: { a: 0, k: 100 },
          nm: 'Fill'
        }
      ],
      ip: 0,
      op: 60,
      st: 0
    }
  ]
};

// 3. AI Brain Orbit animatsiyasi
export const aiBrainAnimation = {
  v: '5.7.4',
  fr: 30,
  ip: 0,
  op: 60,
  w: 100,
  h: 100,
  nm: 'AIBrain',
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'OrbitSquare',
      sr: 1,
      ks: {
        o: { a: 0, k: 90 },
        r: { a: 1, k: [{ t: 0, s: [0] }, { t: 59, s: [360] }] },
        p: { a: 0, k: [50, 50, 0] }
      },
      shapes: [
        {
          ty: 'rc',
          s: { a: 0, k: [56, 56] },
          p: { a: 0, k: [0, 0] },
          r: { a: 0, k: 16 },
          nm: 'OrbitBox'
        },
        {
          ty: 'st',
          c: { a: 0, k: [0.58, 0.2, 0.92, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 4 },
          nm: 'Stroke'
        }
      ],
      ip: 0,
      op: 60,
      st: 0
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: 'SparkDot',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        s: { a: 1, k: [{ t: 0, s: [85, 85, 100] }, { t: 30, s: [115, 115, 100] }, { t: 59, s: [85, 85, 100] }] },
        p: { a: 0, k: [50, 50, 0] }
      },
      shapes: [
        {
          ty: 'el',
          s: { a: 0, k: [24, 24] },
          p: { a: 0, k: [0, 0] },
          nm: 'Center'
        },
        {
          ty: 'fl',
          c: { a: 0, k: [0.96, 0.62, 0.04, 1] },
          o: { a: 0, k: 100 },
          nm: 'Fill'
        }
      ],
      ip: 0,
      op: 60,
      st: 0
    }
  ]
};
