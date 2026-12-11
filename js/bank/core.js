/* Wadah bank soal. Setiap file soal memanggil SKD_BANK.add([...]).
   Format satu soal:
   { id, tes: "TWK"|"TIU"|"TKP", sub, pool: "latihan"|"to1"…"to6"|"diag", level: 1|2|3,
     stem, opsi: [5 teks], kunci: 0-4 (TWK/TIU) atau skor: [5 angka 1-5] (TKP),
     bahas: pembahasan, salah: [alasan per opsi, kosongkan untuk kunci] }  */
(function (root) {
  "use strict";
  var items = [], byId = {}, arsip = {};
  function check(it) {
    var e = [];
    if (!it.id || byId[it.id]) e.push("id kosong/ganda");
    if (["TWK", "TIU", "TKP"].indexOf(it.tes) < 0) e.push("tes");
    if (!it.sub || !it.stem || !it.bahas) e.push("sub/stem/bahas");
    if (!Array.isArray(it.opsi) || it.opsi.length !== 5) e.push("opsi harus 5");
    else if (new Set(it.opsi).size !== 5) e.push("opsi kembar");
    if (it.tes === "TKP") {
      if (!Array.isArray(it.skor) || it.skor.length !== 5 || it.skor.slice().sort().join() !== "1,2,3,4,5") e.push("skor TKP harus 1-5 masing-masing sekali");
    } else if (!(it.kunci >= 0 && it.kunci <= 4)) e.push("kunci");
    return e;
  }
  root.SKD_BANK = {
    items: items,
    errors: [],
    add: function (arr) {
      arr.forEach(function (it) {
        var e = check(it);
        if (e.length) { root.SKD_BANK.errors.push(it.id + ": " + e.join(", ")); return; }
        if (arsip[it.id]) it.pool = "arsip";              // v1.12: soal yang sudah diganti tetap ada untuk riwayat, tapi tidak dipakai lagi
        items.push(it); byId[it.id] = it;
      });
    },
    // menandai soal sebagai arsip; berlaku untuk soal yang sudah dimuat maupun yang dimuat sesudahnya (urutan file tidak berpengaruh)
    arsipkan: function (ids) {
      ids.forEach(function (id) { arsip[id] = 1; if (byId[id]) byId[id].pool = "arsip"; });
    },
    get: function (id) { return byId[id]; }
  };
})(typeof window !== "undefined" ? window : globalThis);
