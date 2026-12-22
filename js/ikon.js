/* Ikon benda untuk soal analogi gambar model ikon (v1.19). Semua ikon digambar sendiri dengan bentuk sederhana
   di kotak 0–100. Setiap ikon bisa tampil "hitam" (siluet penuh, detail putih) atau "garis" (garis tepi saja).
   Jenis unsur:
   p = badan (path), c = badan lingkaran, e = badan elips, r = badan persegi panjang,
   hc/he/hp/hr = lubang (putih di mode hitam, bergaris di mode garis),
   d = garis detail (putih di mode hitam, hitam di mode garis), l = garis tetap hitam (tangkai, rangka),
   t = pita tebal (hitam penuh atau pita berongga). */
(function (root) {
  "use strict";
  var K = {
    buah: { nama: "buah", ikon: {
      apel: [["r", 47.5, 10, 5, 20, 2], ["p", "M54 24 C58 12 72 8 78 12 C74 22 64 27 54 24 Z"], ["p", "M50 30 C40 22 16 24 16 50 C16 74 32 90 43 89 C47 88 53 88 57 89 C68 90 84 74 84 50 C84 24 60 22 50 30 Z"]],
      pisang: [["p", "M18 30 L20 14 L30 14 L30 30 Z"], ["p", "M18 30 C14 66 44 92 86 82 C92 80 92 72 86 70 C58 70 38 52 32 30 C30 24 19 24 18 30 Z"], ["d", "M26 40 C30 60 48 74 72 77"]],
      anggur: [["r", 47.5, 8, 5, 16, 2], ["p", "M52 18 C60 8 74 10 78 14 C70 22 60 22 52 18 Z"], ["c", 36, 36, 10], ["c", 50, 34, 10], ["c", 64, 36, 10], ["c", 43, 51, 10], ["c", 57, 51, 10], ["c", 50, 66, 10]],
      ceri: [["l", "M33 62 Q38 34 56 16 M67 58 Q64 34 56 16", 4], ["p", "M56 16 C64 6 78 8 82 12 C74 20 64 20 56 16 Z"], ["c", 32, 72, 15], ["c", 67, 68, 15]],
      pir: [["l", "M50 22 L52 10", 4.5], ["p", "M53 16 C58 8 70 8 74 11 C68 18 60 19 53 16 Z"], ["p", "M50 20 C42 20 40 32 40 40 C40 48 24 56 24 71 C24 85 37 92 50 92 C63 92 76 85 76 71 C76 56 60 48 60 40 C60 32 58 20 50 20 Z"]],
      semangka: [["p", "M50 92 L12 30 Q50 6 88 30 Z"], ["d", "M19 39 Q50 19 81 39"], ["he", 40, 50, 3, 4.5], ["he", 58, 48, 3, 4.5], ["he", 50, 64, 3, 4.5], ["he", 44, 76, 2.5, 4], ["he", 56, 76, 2.5, 4]],
      nanas: [["p", "M50 36 L38 10 L46 20 L50 4 L54 20 L62 10 Z"], ["e", 50, 64, 22, 28], ["d", "M34 50 L58 84 M44 40 L68 72 M66 50 L42 84 M56 40 L32 72"]],
      stroberi: [["p", "M50 90 C30 80 16 56 20 42 C24 32 38 30 50 34 C62 30 76 32 80 42 C84 56 70 80 50 90 Z"], ["p", "M28 36 L38 22 L45 30 L50 16 L55 30 L62 22 L72 36 Q50 30 28 36 Z"], ["he", 38, 50, 2.5, 3.5], ["he", 50, 56, 2.5, 3.5], ["he", 62, 50, 2.5, 3.5], ["he", 44, 68, 2.5, 3.5], ["he", 56, 68, 2.5, 3.5], ["he", 50, 79, 2.5, 3.5]]
    } },
    kendaraan: { nama: "kendaraan", ikon: {
      mobil: [["p", "M8 68 L8 55 Q10 48 19 46 L29 32 Q32 28 39 28 L63 28 Q69 28 73 33 L83 46 Q92 48 92 56 L92 68 Z"], ["hp", "M33 44 L40 34 L49 34 L49 44 Z"], ["hp", "M54 34 L63 34 L69 44 L54 44 Z"], ["c", 28, 69, 10], ["c", 72, 69, 10], ["hc", 28, 69, 3.5], ["hc", 72, 69, 3.5]],
      bus: [["r", 6, 22, 88, 48, 7], ["hr", 13, 30, 15, 15, 2], ["hr", 32, 30, 15, 15, 2], ["hr", 51, 30, 15, 15, 2], ["hr", 70, 30, 17, 15, 2], ["d", "M10 56 L90 56"], ["c", 26, 72, 9], ["c", 74, 72, 9], ["hc", 26, 72, 3.2], ["hc", 74, 72, 3.2]],
      truk: [["r", 6, 24, 56, 42, 3], ["p", "M64 38 L80 38 L94 54 L94 66 L64 66 Z"], ["hp", "M69 43 L78 43 L87 54 L69 54 Z"], ["c", 22, 70, 9], ["c", 80, 70, 9], ["hc", 22, 70, 3.2], ["hc", 80, 70, 3.2]],
      kereta: [["r", 52, 22, 32, 44, 3], ["r", 12, 38, 42, 28, 3], ["r", 20, 22, 10, 16, 1], ["r", 46, 16, 44, 7, 2], ["hr", 59, 29, 18, 13, 2], ["c", 24, 72, 8], ["c", 46, 72, 8], ["c", 70, 72, 8], ["hc", 24, 72, 3], ["hc", 46, 72, 3], ["hc", 70, 72, 3], ["l", "M6 82 L94 82", 4]],
      kapal: [["r", 54, 26, 11, 18, 2], ["r", 28, 42, 44, 18, 3], ["p", "M6 60 L94 60 L81 84 L19 84 Z"], ["hr", 34, 47, 9, 7, 1.5], ["hr", 47, 47, 9, 7, 1.5], ["hr", 60, 47, 7, 7, 1.5], ["hc", 30, 72, 3.5], ["hc", 45, 72, 3.5], ["hc", 60, 72, 3.5], ["hc", 75, 72, 3.5]],
      perahu: [["l", "M50 72 L50 10", 4], ["p", "M54 12 L54 64 L86 64 Z"], ["p", "M46 22 L46 64 L20 64 Z"], ["p", "M12 70 L88 70 L76 88 L24 88 Z"]],
      pesawat: [["p", "M50 6 C55 6 57 14 57 22 L57 40 L92 58 L92 67 L57 57 L57 76 L68 84 L68 91 L50 86 L32 91 L32 84 L43 76 L43 57 L8 67 L8 58 L43 40 L43 22 C43 14 45 6 50 6 Z"], ["d", "M46 24 L54 24"]],
      helikopter: [["l", "M12 30 L78 30 M45 30 L45 40 M30 84 L66 84 M36 72 L36 84 M58 72 L58 84", 4.5], ["p", "M64 50 L92 42 L92 52 L66 62 Z"], ["e", 45, 56, 25, 17], ["hp", "M25 54 Q27 44 42 44 L42 56 Z"]]
    } },
    hewan: { nama: "hewan", ikon: {
      ikan: [["p", "M12 50 C24 28 56 26 72 46 L90 30 L87 50 L90 70 L72 54 C56 74 24 72 12 50 Z"], ["hc", 27, 46, 4], ["d", "M40 38 Q35 50 40 62"]],
      burung: [["p", "M26 54 L6 44 L12 64 Z"], ["c", 70, 40, 13], ["p", "M81 36 L95 41 L81 46 Z"], ["e", 47, 58, 27, 17], ["d", "M34 54 Q48 44 62 54"], ["hc", 73, 37, 3], ["l", "M44 74 L42 88 M56 74 L58 88", 4]],
      kupu: [["p", "M48 48 C34 16 8 16 10 36 C12 50 30 55 48 52 Z"], ["p", "M52 48 C66 16 92 16 90 36 C88 50 70 55 52 52 Z"], ["p", "M48 55 C30 57 18 68 24 80 C30 90 44 76 48 60 Z"], ["p", "M52 55 C70 57 82 68 76 80 C70 90 56 76 52 60 Z"], ["e", 50, 52, 4.5, 20], ["l", "M48 33 L40 16 M52 33 L60 16", 3.5]],
      kura: [["e", 26, 70, 7, 7], ["e", 70, 70, 7, 7], ["c", 87, 58, 8], ["p", "M14 64 L8 70 L18 68 Z"], ["p", "M16 64 C16 34 80 34 80 64 Z"], ["d", "M34 46 L48 40 L62 46 M28 56 L34 46 L48 52 L62 46 L70 56 M48 52 L48 63"], ["hc", 89, 56, 2]],
      siput: [["p", "M12 78 L80 78 Q92 78 90 66 L86 54 L78 56 L80 66 Q78 70 72 70 L18 70 Q10 72 12 78 Z"], ["c", 44, 50, 23], ["d", "M44 50 m-4 0 a4 4 0 1 1 8 0 a9 9 0 1 1 -17 0 a14 14 0 1 1 27 0"], ["l", "M84 56 L78 38 M88 56 L94 40", 3.5]],
      kucing: [["p", "M18 44 L20 12 L40 28 Q50 25 60 28 L80 12 L82 44 Q88 62 77 75 Q65 86 50 86 Q35 86 23 75 Q12 62 18 44 Z"], ["he", 37, 52, 4.5, 6.5], ["he", 63, 52, 4.5, 6.5], ["hp", "M45 63 L55 63 L50 69 Z"], ["d", "M50 69 L50 74 M42 76 Q50 80 58 76"]],
      kelinci: [["e", 38, 26, 8, 21], ["e", 62, 26, 8, 21], ["c", 50, 62, 26], ["he", 40, 58, 4, 5.5], ["he", 60, 58, 4, 5.5], ["hp", "M45 68 L55 68 L50 73 Z"], ["d", "M38 24 L38 38 M62 24 L62 38"]],
      ular: [["t", "M14 80 C28 94 46 80 44 64 C42 48 58 36 70 44 C78 50 80 40 80 32", 13], ["c", 81, 25, 10], ["hc", 84, 22, 2.5], ["l", "M86 32 L92 38 M92 38 L96 36 M92 38 L94 42", 2.5]]
    } },
    tumbuhan: { nama: "tumbuhan", ikon: {
      cemara: [["r", 45, 80, 10, 13, 1], ["p", "M50 6 L71 36 L61 36 L77 58 L64 58 L82 82 L18 82 L36 58 L23 58 L39 36 L29 36 Z"]],
      pohon: [["p", "M43 60 L57 60 L59 92 L41 92 Z"], ["p", "M30 64 C12 64 10 40 25 35 C25 16 46 10 54 21 C67 11 88 21 81 40 C93 48 87 66 70 64 Z"]],
      kaktus: [["p", "M42 90 L42 56 L28 56 Q21 56 21 49 L21 36 Q21 30 27 30 Q33 30 33 36 L33 45 L42 45 L42 20 Q42 10 50 10 Q58 10 58 20 L58 47 L67 47 L67 30 Q67 24 73 24 Q79 24 79 30 L79 53 Q79 59 72 59 L58 59 L58 90 Z"], ["l", "M30 92 L70 92", 4], ["d", "M50 22 L50 30 M50 40 L50 48 M50 60 L50 68"]],
      tulip: [["l", "M50 62 L50 94", 4.5], ["p", "M50 86 Q32 82 28 64 Q44 68 50 80 Z"], ["p", "M50 86 Q68 82 72 64 Q56 68 50 80 Z"], ["p", "M28 26 L40 38 L50 20 L60 38 L72 26 L72 48 Q72 64 50 64 Q28 64 28 48 Z"]],
      bunga: [["l", "M50 62 L50 94", 4.5], ["p", "M50 86 Q34 84 28 72 Q42 70 50 80 Z"], ["p", "M50.0 10.0 A7.5 13 0 1 0 50.0 36.0 A7.5 13 0 1 0 50.0 10.0 Z"], ["p", "M76.0 25.0 A7.5 13 60 1 0 53.5 38.0 A7.5 13 60 1 0 76.0 25.0 Z"], ["p", "M76.0 55.0 A7.5 13 120 1 0 53.5 42.0 A7.5 13 120 1 0 76.0 55.0 Z"], ["p", "M50.0 70.0 A7.5 13 180 1 0 50.0 44.0 A7.5 13 180 1 0 50.0 70.0 Z"], ["p", "M24.0 55.0 A7.5 13 240 1 0 46.5 42.0 A7.5 13 240 1 0 24.0 55.0 Z"], ["p", "M24.0 25.0 A7.5 13 300 1 0 46.5 38.0 A7.5 13 300 1 0 24.0 25.0 Z"], ["c", 50, 40, 9]],
      daun: [["p", "M14 86 C14 40 44 12 88 12 C88 58 60 86 14 86 Z"], ["d", "M14 86 L74 26 M38 62 L36 42 M52 48 L52 30 M38 62 L58 64 M52 48 L70 50"]],
      palem: [["p", "M45 94 Q42 64 50 34 L57 35 Q51 64 55 94 Z"], ["p", "M53 32 Q34 16 10 28 Q32 26 52 36 Z"], ["p", "M53 32 Q72 14 94 24 Q74 24 55 36 Z"], ["p", "M53 33 Q36 38 24 60 Q40 44 54 37 Z"], ["p", "M53 33 Q70 40 78 62 Q64 44 53 37 Z"], ["l", "M30 94 L70 94", 4]],
      semanggi: [["l", "M50 50 Q54 76 66 94", 4.5], ["c", 36, 36, 14], ["c", 64, 36, 14], ["c", 36, 62, 14], ["c", 64, 62, 14]]
    } },
    pakaian: { nama: "pakaian", ikon: {
      kaos: [["p", "M34 14 L21 18 L6 34 L19 47 L28 40 L28 88 L72 88 L72 40 L81 47 L94 34 L79 18 L66 14 Q60 25 50 25 Q40 25 34 14 Z"]],
      celana: [["p", "M27 10 L73 10 L81 90 L58 90 L50 40 L42 90 L19 90 Z"], ["d", "M27 21 L73 21 M50 21 L50 34"]],
      rok: [["p", "M34 12 L66 12 L66 24 L86 80 Q78 88 70 80 Q62 88 54 80 Q46 88 38 80 Q30 88 22 80 Q18 84 14 80 L34 24 Z"], ["d", "M34 24 L66 24 M44 28 L38 80 M56 28 L62 80"]],
      kemeja: [["p", "M34 10 L20 16 L6 58 L18 63 L28 40 L28 90 L72 90 L72 40 L82 63 L94 58 L80 16 L66 10 L58 22 L50 14 L42 22 Z"], ["d", "M50 18 L50 88"], ["hc", 56, 40, 2.6], ["hc", 56, 56, 2.6], ["hc", 56, 72, 2.6]],
      kauskaki: [["p", "M34 8 L60 8 L60 56 L80 66 Q92 72 86 84 Q81 92 70 89 L42 80 Q31 76 34 62 Z"], ["d", "M34 20 L60 20 M34 15 L60 15"]],
      jaket: [["p", "M36 10 L22 16 L8 60 L8 86 L22 86 L26 52 L26 90 L74 90 L74 52 L78 86 L92 86 L92 60 L78 16 L64 10 Q58 18 50 18 Q42 18 36 10 Z"], ["d", "M50 19 L50 88 M33 66 L43 66 M57 66 L67 66"]],
      gaun: [["p", "M36 8 L42 8 L44 18 L56 18 L58 8 L64 8 L61 36 L84 92 L16 92 L39 36 Z"], ["d", "M39 36 L61 36"]],
      celanapendek: [["p", "M22 18 L78 18 L84 72 L58 72 L50 46 L42 72 L16 72 Z"], ["d", "M22 29 L78 29 M50 29 L50 40"]]
    } },
    makanan: { nama: "makanan", ikon: {
      donat: [["c", 50, 50, 37], ["hc", 50, 50, 13], ["d", "M30 30 L35 34 M64 24 L68 30 M72 58 L78 56 M26 60 L32 62 M44 76 L50 74 M58 72 L60 78"]],
      pizza: [["p", "M50 92 L12 22 Q50 4 88 22 Z"], ["d", "M17 31 Q50 14 83 31"], ["hc", 40, 44, 5.5], ["hc", 60, 46, 5.5], ["hc", 50, 66, 5.5]],
      burger: [["p", "M12 46 Q12 14 50 14 Q88 14 88 46 Z"], ["r", 8, 51, 84, 14, 7], ["p", "M12 70 L88 70 Q88 88 70 88 L30 88 Q12 88 12 70 Z"], ["he", 36, 30, 2.5, 4], ["he", 52, 25, 2.5, 4], ["he", 66, 32, 2.5, 4]],
      eskrim: [["p", "M30 46 L70 46 L50 94 Z"], ["p", "M25 49 Q20 18 50 14 Q80 18 75 49 Z"], ["d", "M37 54 L57 76 M46 50 L63 64 M63 54 L43 76"]],
      sate: [["l", "M14 88 L88 14", 4], ["e", 30, 72, 10, 9], ["e", 46, 56, 10, 9], ["e", 62, 40, 10, 9], ["e", 78, 24, 9, 8]],
      kue: [["r", 18, 54, 64, 34, 4], ["r", 28, 36, 44, 18, 3], ["d", "M18 66 Q26 72 34 66 Q42 72 50 66 Q58 72 66 66 Q74 72 82 66"], ["r", 37, 20, 5, 16, 1], ["r", 48, 20, 5, 16, 1], ["r", 59, 20, 5, 16, 1], ["p", "M39.5 8 Q44 14 39.5 18 Q35 14 39.5 8 Z M50.5 8 Q55 14 50.5 18 Q46 14 50.5 8 Z M61.5 8 Q66 14 61.5 18 Q57 14 61.5 8 Z"]],
      permen: [["p", "M32 50 L8 34 L12 50 L8 66 Z"], ["p", "M68 50 L92 34 L88 50 L92 66 Z"], ["e", 50, 50, 22, 17], ["d", "M40 36 L52 64 M52 34 L62 60"]],
      keju: [["p", "M8 80 L8 52 L92 30 L92 80 Z"], ["d", "M8 52 L54 52 L92 30"], ["hc", 28, 66, 6], ["hc", 56, 64, 5], ["hc", 76, 70, 6.5], ["hc", 44, 74, 3.5], ["hc", 78, 46, 4]]
    } },
    bangun: { nama: "bangun datar", ikon: {
      persegipanjang: [["r", 8, 28, 84, 44, 0]],
      segitiga: [["p", "M50 12 L90 84 L10 84 Z"]],
      persegi: [["r", 16, 16, 68, 68, 0]],
      segilima: [["p", "M50 10 L89 38 L74 86 L26 86 L11 38 Z"]],
      segienam: [["p", "M30 14 L70 14 L90 50 L70 86 L30 86 L10 50 Z"]],
      belahketupat: [["p", "M50 6 L84 50 L50 94 L16 50 Z"]],
      trapesium: [["p", "M30 24 L70 24 L92 78 L8 78 Z"]],
      jajargenjang: [["p", "M30 24 L92 24 L70 78 L8 78 Z"]]
    } },
    langit: { nama: "cuaca/langit", ikon: {
      matahari: [["l", "M50 6 L50 20 M50 80 L50 94 M6 50 L20 50 M80 50 L94 50 M19 19 L29 29 M71 71 L81 81 M81 19 L71 29 M29 71 L19 81", 5], ["c", 50, 50, 22]],
      bulan: [["p", "M60 10 A40 40 0 1 0 90 66 A32 32 0 1 1 60 10 Z"]],
      awan: [["p", "M24 74 Q6 74 6 59 Q6 44 21 44 Q23 25 44 25 Q59 25 65 38 Q71 32 79 34 Q94 38 92 55 Q96 74 76 74 Z"]],
      petir: [["p", "M60 6 L20 56 L46 56 L37 94 L80 40 L54 40 Z"]],
      tetes: [["p", "M26 54 Q8 54 8 41 Q8 28 21 28 Q23 12 42 12 Q55 12 61 24 Q67 18 75 20 Q90 24 88 40 Q92 54 74 54 Z"], ["t", "M30 66 L24 84 M50 66 L44 84 M70 66 L64 84", 8]],
      salju: [["t", "M50 10 L50 90 M15 30 L85 70 M15 70 L85 30 M40 14 L50 24 L60 14 M40 86 L50 76 L60 86 M16 44 L26 38 L22 26 M84 56 L74 62 L78 74 M16 56 L26 62 L22 74 M84 44 L74 38 L78 26", 9]],
      komet: [["t", "M56 40 L14 12 M60 50 L10 38 M56 60 L20 66", 8], ["c", 66, 50, 20], ["d", "M58 40 Q62 36 68 37"]],
      planet: [["t", "M14 62 A40 12 -18 0 1 86 38", 6], ["c", 50, 50, 22], ["t", "M86 38 A40 12 -18 0 1 14 62", 6]]
    } }
  };
  var PASANGAN = [["buah", "kendaraan"], ["hewan", "tumbuhan"], ["pakaian", "makanan"], ["bangun", "langit"]];
  var NAMA_IKON = { apel: "apel", pisang: "pisang", anggur: "anggur", ceri: "ceri", pir: "pir", semangka: "semangka", nanas: "nanas", stroberi: "stroberi",
    mobil: "mobil", bus: "bus", truk: "truk", kereta: "kereta api", kapal: "kapal", perahu: "perahu layar", pesawat: "pesawat", helikopter: "helikopter",
    ikan: "ikan", burung: "burung", kupu: "kupu-kupu", kura: "kura-kura", siput: "siput", kucing: "kucing", kelinci: "kelinci", ular: "ular",
    cemara: "pohon cemara", pohon: "pohon", kaktus: "kaktus", tulip: "tulip", bunga: "bunga", daun: "daun", palem: "pohon palem", semanggi: "semanggi",
    kaos: "kaus", celana: "celana", rok: "rok", kemeja: "kemeja", kauskaki: "kaus kaki", jaket: "jaket", gaun: "gaun", celanapendek: "celana pendek",
    donat: "donat", pizza: "piza", burger: "burger", eskrim: "es krim", sate: "sate", kue: "kue tar", permen: "permen", keju: "keju",
    persegipanjang: "persegi panjang", segitiga: "segitiga", persegi: "persegi", segilima: "segi lima", segienam: "segi enam", belahketupat: "belah ketupat", trapesium: "trapesium", jajargenjang: "jajargenjang",
    matahari: "matahari", bulan: "bulan sabit", awan: "awan", petir: "petir", tetes: "awan hujan", salju: "kepingan salju", komet: "komet", planet: "planet bercincin" };

  var INK = "currentColor", BG = "var(--card,#fff)";
  function el(u, hitam) {
    var t = u[0], bodyA = hitam ? ' fill="' + INK + '" stroke="' + INK + '" stroke-width="4"' : ' fill="' + BG + '" stroke="' + INK + '" stroke-width="4"';
    var holeA = hitam ? ' fill="' + BG + '" stroke="none"' : ' fill="' + BG + '" stroke="' + INK + '" stroke-width="3"';
    var j = ' stroke-linejoin="round" stroke-linecap="round"';
    if (t === "p") return '<path d="' + u[1] + '"' + bodyA + j + "/>";
    if (t === "c") return '<circle cx="' + u[1] + '" cy="' + u[2] + '" r="' + u[3] + '"' + bodyA + "/>";
    if (t === "e") return '<ellipse cx="' + u[1] + '" cy="' + u[2] + '" rx="' + u[3] + '" ry="' + u[4] + '"' + bodyA + "/>";
    if (t === "r") return '<rect x="' + u[1] + '" y="' + u[2] + '" width="' + u[3] + '" height="' + u[4] + '" rx="' + (u[5] || 0) + '"' + bodyA + j + "/>";
    if (t === "hc") return '<circle cx="' + u[1] + '" cy="' + u[2] + '" r="' + u[3] + '"' + holeA + "/>";
    if (t === "he") return '<ellipse cx="' + u[1] + '" cy="' + u[2] + '" rx="' + u[3] + '" ry="' + u[4] + '"' + holeA + "/>";
    if (t === "hp") return '<path d="' + u[1] + '"' + holeA + j + "/>";
    if (t === "hr") return '<rect x="' + u[1] + '" y="' + u[2] + '" width="' + u[3] + '" height="' + u[4] + '" rx="' + (u[5] || 0) + '"' + holeA + "/>";
    if (t === "d") return '<path d="' + u[1] + '" fill="none" stroke="' + (hitam ? BG : INK) + '" stroke-width="3"' + j + "/>";
    if (t === "l") return '<path d="' + u[1] + '" fill="none" stroke="' + INK + '" stroke-width="' + u[2] + '"' + j + "/>";
    return "";
  }
  // pita yang berurutan: semua garis luar dulu, lalu isi putih (mode garis) supaya sambungan antarpita menyatu
  function ikonIsi(spec, hitam) {
    var out = "", j = ' fill="none" stroke-linejoin="round" stroke-linecap="round"', i = 0;
    while (i < spec.length) {
      if (spec[i][0] !== "t") { out += el(spec[i], hitam); i++; continue; }
      var grup = []; while (i < spec.length && spec[i][0] === "t") grup.push(spec[i++]);
      out += grup.map(function (u) { return '<path d="' + u[1] + '"' + j + ' stroke="' + INK + '" stroke-width="' + u[2] + '"/>'; }).join("");
      if (!hitam) out += grup.map(function (u) { return '<path d="' + u[1] + '"' + j + ' stroke="' + BG + '" stroke-width="' + (u[2] - 7) + '"/>'; }).join("");
    }
    return out;
  }
  function ikonSVG(kel, nama, hitam, x, y, s) {
    return '<g class="ik" data-k="' + kel + '" data-n="' + nama + '" data-w="' + (hitam ? 1 : 0) + '" transform="translate(' + x + " " + y + ") scale(" + (s / 100) + ')">' + ikonIsi(K[kel].ikon[nama], hitam) + "</g>";
  }
  root.IKON = { K: K, PASANGAN: PASANGAN, NAMA: NAMA_IKON, svg: ikonSVG };
})(typeof window !== "undefined" ? window : globalThis);
