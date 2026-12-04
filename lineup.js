/* Shared lineup data + pitch renderer for Peyoteros.
   Used by alineacion.html (the builder) and index.html (read-only match history).
   Kept dependency-free; the SVG uses inline presentation attributes so an
   exported/serialized copy renders correctly without page CSS. */
(function (root) {
  var ROSTER = [
    {n:1,name:"Alexis Becerra"},{n:2,name:"Alberto Cornelio"},{n:4,name:"Alberto Bretón"},{n:5,name:"José Saborit"},
    {n:6,name:"Tomás Martínez"},{n:7,name:"Edgar Zapata"},{n:8,name:"Fernando Reséndiz"},{n:9,name:"Francisco Zaldívar"},
    {n:10,name:"José A. Morales"},{n:11,name:"David Alejandre"},{n:12,name:"Leonardo Lugo"},{n:13,name:"Marcos Balbuena"},
    {n:14,name:"Alberto Galeana"},{n:16,name:"Alejandro Ruan"},{n:17,name:"Alejandro Paz"},{n:18,name:"Fernando Alonso"},
    {n:19,name:"Rodrigo Paz"},{n:25,name:"Juan M. Cadena"},{n:27,name:"Jaime Cabrera"},{n:28,name:"René Come"},
    {n:29,name:"Daniel Zaldívar"},{n:30,name:"Camilo Lugo"},{n:32,name:"Óscar Sandín"},{n:33,name:"Luis González"},
    {n:34,name:"Blas Castillo"},{n:44,name:"Kevin De La Rosa"},{n:46,name:"David Hernández"},{n:47,name:"Angelus Hidalgo"},
    {n:50,name:"Andrés Benítez"},{n:51,name:"Moisés Ramírez"},{n:52,name:"Rodrigo Barrales"},{n:54,name:"Sam Smith"},
    {n:57,name:"Víctor Muñoz"},{n:60,name:"Víctor Alfaro"},{n:66,name:"Luis Islas"},{n:71,name:"Edson Valencia"},
    {n:77,name:"José D. Sánchez"},{n:80,name:"Cristian Lugo"},{n:82,name:"Eduardo Gomora"},{n:85,name:"Luis Valle"},
    {n:88,name:"José A. Jara"},{n:90,name:"Diego Moreno"},{n:91,name:"Emmanuel Vivanco"},{n:99,name:"Roberto Moreno"}
  ];
  var FORMATIONS = {
    "4-4-2":  [[50,88],[16,72],[39,75],[61,75],[84,72],[16,48],[39,50],[61,50],[84,48],[39,25],[61,25]],
    "4-3-3":  [[50,88],[16,72],[39,75],[61,75],[84,72],[30,52],[50,55],[70,52],[20,27],[50,22],[80,27]],
    "4-2-3-1":[[50,88],[16,73],[39,76],[61,76],[84,73],[36,58],[64,58],[22,38],[50,40],[78,38],[50,20]],
    "4-1-4-1":[[50,88],[16,72],[39,75],[61,75],[84,72],[50,60],[14,44],[37,46],[63,46],[86,44],[50,22]],
    "4-5-1":  [[50,88],[16,72],[39,75],[61,75],[84,72],[12,48],[31,52],[50,54],[69,52],[88,48],[50,24]],
    "4-4-2 rombo":[[50,88],[16,72],[39,75],[61,75],[84,72],[50,60],[28,48],[72,48],[50,38],[39,22],[61,22]],
    "3-5-2":  [[50,88],[28,73],[50,71],[72,73],[12,52],[33,54],[50,56],[67,54],[88,52],[39,26],[61,26]],
    "3-4-3":  [[50,88],[28,73],[50,71],[72,73],[14,52],[38,54],[62,54],[86,52],[20,27],[50,22],[80,27]],
    "3-4-1-2":[[50,88],[28,73],[50,71],[72,73],[14,54],[38,56],[62,56],[86,54],[50,40],[37,23],[63,23]],
    "5-3-2":  [[50,88],[12,70],[31,72],[50,71],[69,72],[88,70],[31,50],[50,52],[69,50],[39,26],[61,26]],
    "5-4-1":  [[50,88],[12,70],[31,72],[50,71],[69,72],[88,70],[16,48],[39,50],[61,50],[84,48],[50,24]]
  };
  var W = 100, H = 150;
  var byNum = {};
  ROSTER.forEach(function (r) { byNum[r.n] = r; });

  // "José A. Morales" -> ["José A.", "Morales"]; "Kevin De La Rosa" -> ["Kevin", "De La Rosa"]
  function splitName(name) {
    var p = name.split(" "), i = 1;
    while (i < p.length - 1 && /^[A-ZÁÉÍÓÚÑ]\.$/.test(p[i])) i++;
    return [p.slice(0, i).join(" "), p.slice(i).join(" ")];
  }

  // formation: key into FORMATIONS. assign: {slotIndex: playerNumber}.
  // opts.label overrides the top caption. opts.interactive adds .slot class + data-i.
  // opts.pos: {slotIndex: [x, y%]} overrides a slot's formation spot (players dragged by hand).
  function pitchSVG(formation, assign, opts) {
    opts = opts || {};
    var coords = FORMATIONS[formation] || FORMATIONS["4-3-3"];
    var label = opts.label != null ? opts.label : ("PEYOTEROS · " + formation);
    var s = '<svg id="pitch" viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect width="' + W + '" height="' + H + '" fill="#186235"/>';
    for (var i = 0; i < 8; i++) { if (i % 2) s += '<rect x="0" y="' + (i * H / 8) + '" width="' + W + '" height="' + (H / 8) + '" fill="#1f7a43"/>'; }
    var L = 'stroke="rgba(255,255,255,.72)" stroke-width="0.5" fill="none"';
    s += '<rect x="3" y="3" width="' + (W - 6) + '" height="' + (H - 6) + '" ' + L + '/>';
    s += '<line x1="3" y1="' + (H / 2) + '" x2="' + (W - 3) + '" y2="' + (H / 2) + '" ' + L + '/>';
    s += '<circle cx="' + (W / 2) + '" cy="' + (H / 2) + '" r="11" ' + L + '/><circle cx="' + (W / 2) + '" cy="' + (H / 2) + '" r="0.8" fill="rgba(255,255,255,.72)"/>';
    s += '<rect x="24" y="3" width="52" height="18" ' + L + '/><rect x="37" y="3" width="26" height="8" ' + L + '/>';
    s += '<rect x="24" y="' + (H - 21) + '" width="52" height="18" ' + L + '/><rect x="37" y="' + (H - 11) + '" width="26" height="8" ' + L + '/>';
    s += '<text x="' + (W / 2) + '" y="8.6" text-anchor="middle" fill="rgba(255,255,255,.9)" font-size="3.4" font-weight="bold" font-family="Arial">' + label + '</text>';
    coords.forEach(function (c, i) {
      if (opts.pos && opts.pos[i]) c = opts.pos[i];
      var x = c[0], y = c[1] / 100 * H;
      var pn = assign && assign[i] != null ? assign[i] : null;
      var p = pn != null ? byNum[pn] : null;
      var attrs = opts.interactive ? ' class="slot" data-i="' + i + '" style="cursor:pointer"' : '';
      s += '<g' + attrs + ' transform="translate(' + x + ',' + y + ')">';
      if (p) {
        s += '<circle r="6" fill="#3f7cb5" stroke="#ffffff" stroke-width="0.5"/>';
        s += '<text x="0" y="-0.3" font-size="4.6" text-anchor="middle" dominant-baseline="central" fill="#ffffff" font-weight="bold" font-family="Arial, sans-serif">' + p.n + '</text>';
        var nm = splitName(p.name), T = ' text-anchor="middle" fill="#ffffff" stroke="rgba(0,0,0,0.6)" stroke-width="0.5" paint-order="stroke" font-family="Arial, sans-serif"';
        s += '<text x="0" y="9.4" font-size="2.6"' + T + '>' + nm[0] + '</text>';
        s += '<text x="0" y="12.5" font-size="2.8" font-weight="bold"' + T + '>' + nm[1] + '</text>';
      } else {
        s += '<circle r="6" fill="rgba(255,255,255,0.10)" stroke="rgba(255,255,255,0.55)" stroke-width="0.5" stroke-dasharray="1.6 1.4"/>';
        s += '<text x="0" y="0" font-size="6" text-anchor="middle" dominant-baseline="central" fill="rgba(255,255,255,0.72)" font-family="Arial, sans-serif">+</text>';
      }
      s += '</g>';
    });
    return s + '</svg>';
  }

  function count(assign) { var n = 0; if (assign) for (var k in assign) if (assign[k] != null) n++; return n; }

  root.PEYO = { ROSTER: ROSTER, FORMATIONS: FORMATIONS, byNum: byNum, splitName: splitName, pitchSVG: pitchSVG, count: count, W: W, H: H };
})(window);
