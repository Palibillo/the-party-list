var process={env:{}};var Buffer={from:function(s){return{toString:function(){return btoa(unescape(encodeURIComponent(s)))}}}};var __dirname='';
(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // ../demo/shims/express.js
  var require_express = __commonJS({
    "../demo/shims/express.js"(exports, module) {
      function express2() {
        return { use() {
        }, get() {
        } };
      }
      express2.static = () => null;
      module.exports = express2;
    }
  });

  // ../demo/shims/http.js
  var require_http = __commonJS({
    "../demo/shims/http.js"(exports, module) {
      module.exports = { createServer: () => ({ listen(_p, cb) {
        cb && cb();
      } }) };
    }
  });

  // ../demo/shims/path.js
  var require_path = __commonJS({
    "../demo/shims/path.js"(exports, module) {
      module.exports = { join: (...a) => a.join("/"), relative: (a, b) => b, sep: "/" };
    }
  });

  // ../demo/shims/fs.js
  var require_fs = __commonJS({
    "../demo/shims/fs.js"(exports, module) {
      module.exports = { readdirSync: () => [] };
    }
  });

  // ../demo/shims/crypto.js
  var require_crypto = __commonJS({
    "../demo/shims/crypto.js"(exports, module) {
      var rnd = (n) => {
        const a = new Uint32Array(1);
        crypto.getRandomValues(a);
        return a[0] % n;
      };
      module.exports = { randomInt: (n) => rnd(n), randomUUID: () => globalThis.crypto.randomUUID ? globalThis.crypto.randomUUID() : "id-" + Date.now().toString(36) + Math.random().toString(36).slice(2) };
    }
  });

  // ../demo/shims/socketio.js
  var require_socketio = __commonJS({
    "../demo/shims/socketio.js"(exports, module) {
      var sockets = /* @__PURE__ */ new Map();
      var handler = null;
      var Server2 = class {
        constructor() {
        }
        on(ev, fn) {
          if (ev === "connection") handler = fn;
        }
        to(id) {
          return { emit: (ev, data) => {
            const s = sockets.get(id);
            if (window.__onDeliver) window.__onDeliver(ev, data);
            if (s) s.win.postMessage({ pl: "ev", ev, data: JSON.parse(JSON.stringify(data ?? null)) }, "*");
          } };
        }
      };
      var n = 0;
      window.addEventListener("message", (e) => {
        const m = e.data;
        if (!m || !m.pl) return;
        if (m.pl === "connect") {
          const id = "sock" + ++n;
          const hs = {};
          const sock = { id, win: e.source, handshake: { headers: { host: location.host || "demo" }, secure: true }, on(ev, fn) {
            hs[ev] = fn;
          }, hs };
          sockets.set(id, sock);
          e.source.postMessage({ pl: "connected", sid: id, cid: m.cid }, "*");
          handler(sock);
        } else if (m.pl === "emit") {
          const s = sockets.get(m.sid);
          const fn = s && s.hs[m.ev];
          if (!fn) return;
          const cb = m.ack ? (res) => s.win.postMessage({ pl: "ack", ack: m.ack, res: JSON.parse(JSON.stringify(res ?? null)) }, "*") : void 0;
          try {
            fn(m.data, cb);
          } catch (err) {
            console.error(err);
          }
          if (window.__onEmit) window.__onEmit(m.ev, m.data);
        }
      });
      module.exports = { Server: Server2, __sockets: sockets };
    }
  });

  // node_modules/qrcode/lib/can-promise.js
  var require_can_promise = __commonJS({
    "node_modules/qrcode/lib/can-promise.js"(exports, module) {
      module.exports = function() {
        return typeof Promise === "function" && Promise.prototype && Promise.prototype.then;
      };
    }
  });

  // node_modules/qrcode/lib/core/utils.js
  var require_utils = __commonJS({
    "node_modules/qrcode/lib/core/utils.js"(exports) {
      var toSJISFunction;
      var CODEWORDS_COUNT = [
        0,
        // Not used
        26,
        44,
        70,
        100,
        134,
        172,
        196,
        242,
        292,
        346,
        404,
        466,
        532,
        581,
        655,
        733,
        815,
        901,
        991,
        1085,
        1156,
        1258,
        1364,
        1474,
        1588,
        1706,
        1828,
        1921,
        2051,
        2185,
        2323,
        2465,
        2611,
        2761,
        2876,
        3034,
        3196,
        3362,
        3532,
        3706
      ];
      exports.getSymbolSize = function getSymbolSize(version) {
        if (!version) throw new Error('"version" cannot be null or undefined');
        if (version < 1 || version > 40) throw new Error('"version" should be in range from 1 to 40');
        return version * 4 + 17;
      };
      exports.getSymbolTotalCodewords = function getSymbolTotalCodewords(version) {
        return CODEWORDS_COUNT[version];
      };
      exports.getBCHDigit = function(data) {
        let digit = 0;
        while (data !== 0) {
          digit++;
          data >>>= 1;
        }
        return digit;
      };
      exports.setToSJISFunction = function setToSJISFunction(f) {
        if (typeof f !== "function") {
          throw new Error('"toSJISFunc" is not a valid function.');
        }
        toSJISFunction = f;
      };
      exports.isKanjiModeEnabled = function() {
        return typeof toSJISFunction !== "undefined";
      };
      exports.toSJIS = function toSJIS(kanji) {
        return toSJISFunction(kanji);
      };
    }
  });

  // node_modules/qrcode/lib/core/error-correction-level.js
  var require_error_correction_level = __commonJS({
    "node_modules/qrcode/lib/core/error-correction-level.js"(exports) {
      exports.L = { bit: 1 };
      exports.M = { bit: 0 };
      exports.Q = { bit: 3 };
      exports.H = { bit: 2 };
      function fromString(string) {
        if (typeof string !== "string") {
          throw new Error("Param is not a string");
        }
        const lcStr = string.toLowerCase();
        switch (lcStr) {
          case "l":
          case "low":
            return exports.L;
          case "m":
          case "medium":
            return exports.M;
          case "q":
          case "quartile":
            return exports.Q;
          case "h":
          case "high":
            return exports.H;
          default:
            throw new Error("Unknown EC Level: " + string);
        }
      }
      exports.isValid = function isValid(level) {
        return level && typeof level.bit !== "undefined" && level.bit >= 0 && level.bit < 4;
      };
      exports.from = function from(value, defaultValue) {
        if (exports.isValid(value)) {
          return value;
        }
        try {
          return fromString(value);
        } catch (e) {
          return defaultValue;
        }
      };
    }
  });

  // node_modules/qrcode/lib/core/bit-buffer.js
  var require_bit_buffer = __commonJS({
    "node_modules/qrcode/lib/core/bit-buffer.js"(exports, module) {
      function BitBuffer() {
        this.buffer = [];
        this.length = 0;
      }
      BitBuffer.prototype = {
        get: function(index) {
          const bufIndex = Math.floor(index / 8);
          return (this.buffer[bufIndex] >>> 7 - index % 8 & 1) === 1;
        },
        put: function(num, length) {
          for (let i = 0; i < length; i++) {
            this.putBit((num >>> length - i - 1 & 1) === 1);
          }
        },
        getLengthInBits: function() {
          return this.length;
        },
        putBit: function(bit) {
          const bufIndex = Math.floor(this.length / 8);
          if (this.buffer.length <= bufIndex) {
            this.buffer.push(0);
          }
          if (bit) {
            this.buffer[bufIndex] |= 128 >>> this.length % 8;
          }
          this.length++;
        }
      };
      module.exports = BitBuffer;
    }
  });

  // node_modules/qrcode/lib/core/bit-matrix.js
  var require_bit_matrix = __commonJS({
    "node_modules/qrcode/lib/core/bit-matrix.js"(exports, module) {
      function BitMatrix(size) {
        if (!size || size < 1) {
          throw new Error("BitMatrix size must be defined and greater than 0");
        }
        this.size = size;
        this.data = new Uint8Array(size * size);
        this.reservedBit = new Uint8Array(size * size);
      }
      BitMatrix.prototype.set = function(row, col, value, reserved) {
        const index = row * this.size + col;
        this.data[index] = value;
        if (reserved) this.reservedBit[index] = true;
      };
      BitMatrix.prototype.get = function(row, col) {
        return this.data[row * this.size + col];
      };
      BitMatrix.prototype.xor = function(row, col, value) {
        this.data[row * this.size + col] ^= value;
      };
      BitMatrix.prototype.isReserved = function(row, col) {
        return this.reservedBit[row * this.size + col];
      };
      module.exports = BitMatrix;
    }
  });

  // node_modules/qrcode/lib/core/alignment-pattern.js
  var require_alignment_pattern = __commonJS({
    "node_modules/qrcode/lib/core/alignment-pattern.js"(exports) {
      var getSymbolSize = require_utils().getSymbolSize;
      exports.getRowColCoords = function getRowColCoords(version) {
        if (version === 1) return [];
        const posCount = Math.floor(version / 7) + 2;
        const size = getSymbolSize(version);
        const intervals = size === 145 ? 26 : Math.ceil((size - 13) / (2 * posCount - 2)) * 2;
        const positions = [size - 7];
        for (let i = 1; i < posCount - 1; i++) {
          positions[i] = positions[i - 1] - intervals;
        }
        positions.push(6);
        return positions.reverse();
      };
      exports.getPositions = function getPositions(version) {
        const coords = [];
        const pos = exports.getRowColCoords(version);
        const posLength = pos.length;
        for (let i = 0; i < posLength; i++) {
          for (let j = 0; j < posLength; j++) {
            if (i === 0 && j === 0 || // top-left
            i === 0 && j === posLength - 1 || // bottom-left
            i === posLength - 1 && j === 0) {
              continue;
            }
            coords.push([pos[i], pos[j]]);
          }
        }
        return coords;
      };
    }
  });

  // node_modules/qrcode/lib/core/finder-pattern.js
  var require_finder_pattern = __commonJS({
    "node_modules/qrcode/lib/core/finder-pattern.js"(exports) {
      var getSymbolSize = require_utils().getSymbolSize;
      var FINDER_PATTERN_SIZE = 7;
      exports.getPositions = function getPositions(version) {
        const size = getSymbolSize(version);
        return [
          // top-left
          [0, 0],
          // top-right
          [size - FINDER_PATTERN_SIZE, 0],
          // bottom-left
          [0, size - FINDER_PATTERN_SIZE]
        ];
      };
    }
  });

  // node_modules/qrcode/lib/core/mask-pattern.js
  var require_mask_pattern = __commonJS({
    "node_modules/qrcode/lib/core/mask-pattern.js"(exports) {
      exports.Patterns = {
        PATTERN000: 0,
        PATTERN001: 1,
        PATTERN010: 2,
        PATTERN011: 3,
        PATTERN100: 4,
        PATTERN101: 5,
        PATTERN110: 6,
        PATTERN111: 7
      };
      var PenaltyScores = {
        N1: 3,
        N2: 3,
        N3: 40,
        N4: 10
      };
      exports.isValid = function isValid(mask) {
        return mask != null && mask !== "" && !isNaN(mask) && mask >= 0 && mask <= 7;
      };
      exports.from = function from(value) {
        return exports.isValid(value) ? parseInt(value, 10) : void 0;
      };
      exports.getPenaltyN1 = function getPenaltyN1(data) {
        const size = data.size;
        let points = 0;
        let sameCountCol = 0;
        let sameCountRow = 0;
        let lastCol = null;
        let lastRow = null;
        for (let row = 0; row < size; row++) {
          sameCountCol = sameCountRow = 0;
          lastCol = lastRow = null;
          for (let col = 0; col < size; col++) {
            let module2 = data.get(row, col);
            if (module2 === lastCol) {
              sameCountCol++;
            } else {
              if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
              lastCol = module2;
              sameCountCol = 1;
            }
            module2 = data.get(col, row);
            if (module2 === lastRow) {
              sameCountRow++;
            } else {
              if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
              lastRow = module2;
              sameCountRow = 1;
            }
          }
          if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
          if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
        }
        return points;
      };
      exports.getPenaltyN2 = function getPenaltyN2(data) {
        const size = data.size;
        let points = 0;
        for (let row = 0; row < size - 1; row++) {
          for (let col = 0; col < size - 1; col++) {
            const last = data.get(row, col) + data.get(row, col + 1) + data.get(row + 1, col) + data.get(row + 1, col + 1);
            if (last === 4 || last === 0) points++;
          }
        }
        return points * PenaltyScores.N2;
      };
      exports.getPenaltyN3 = function getPenaltyN3(data) {
        const size = data.size;
        let points = 0;
        let bitsCol = 0;
        let bitsRow = 0;
        for (let row = 0; row < size; row++) {
          bitsCol = bitsRow = 0;
          for (let col = 0; col < size; col++) {
            bitsCol = bitsCol << 1 & 2047 | data.get(row, col);
            if (col >= 10 && (bitsCol === 1488 || bitsCol === 93)) points++;
            bitsRow = bitsRow << 1 & 2047 | data.get(col, row);
            if (col >= 10 && (bitsRow === 1488 || bitsRow === 93)) points++;
          }
        }
        return points * PenaltyScores.N3;
      };
      exports.getPenaltyN4 = function getPenaltyN4(data) {
        let darkCount = 0;
        const modulesCount = data.data.length;
        for (let i = 0; i < modulesCount; i++) darkCount += data.data[i];
        const k = Math.abs(Math.ceil(darkCount * 100 / modulesCount / 5) - 10);
        return k * PenaltyScores.N4;
      };
      function getMaskAt(maskPattern, i, j) {
        switch (maskPattern) {
          case exports.Patterns.PATTERN000:
            return (i + j) % 2 === 0;
          case exports.Patterns.PATTERN001:
            return i % 2 === 0;
          case exports.Patterns.PATTERN010:
            return j % 3 === 0;
          case exports.Patterns.PATTERN011:
            return (i + j) % 3 === 0;
          case exports.Patterns.PATTERN100:
            return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0;
          case exports.Patterns.PATTERN101:
            return i * j % 2 + i * j % 3 === 0;
          case exports.Patterns.PATTERN110:
            return (i * j % 2 + i * j % 3) % 2 === 0;
          case exports.Patterns.PATTERN111:
            return (i * j % 3 + (i + j) % 2) % 2 === 0;
          default:
            throw new Error("bad maskPattern:" + maskPattern);
        }
      }
      exports.applyMask = function applyMask(pattern, data) {
        const size = data.size;
        for (let col = 0; col < size; col++) {
          for (let row = 0; row < size; row++) {
            if (data.isReserved(row, col)) continue;
            data.xor(row, col, getMaskAt(pattern, row, col));
          }
        }
      };
      exports.getBestMask = function getBestMask(data, setupFormatFunc) {
        const numPatterns = Object.keys(exports.Patterns).length;
        let bestPattern = 0;
        let lowerPenalty = Infinity;
        for (let p = 0; p < numPatterns; p++) {
          setupFormatFunc(p);
          exports.applyMask(p, data);
          const penalty = exports.getPenaltyN1(data) + exports.getPenaltyN2(data) + exports.getPenaltyN3(data) + exports.getPenaltyN4(data);
          exports.applyMask(p, data);
          if (penalty < lowerPenalty) {
            lowerPenalty = penalty;
            bestPattern = p;
          }
        }
        return bestPattern;
      };
    }
  });

  // node_modules/qrcode/lib/core/error-correction-code.js
  var require_error_correction_code = __commonJS({
    "node_modules/qrcode/lib/core/error-correction-code.js"(exports) {
      var ECLevel = require_error_correction_level();
      var EC_BLOCKS_TABLE = [
        // L  M  Q  H
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        2,
        2,
        1,
        2,
        2,
        4,
        1,
        2,
        4,
        4,
        2,
        4,
        4,
        4,
        2,
        4,
        6,
        5,
        2,
        4,
        6,
        6,
        2,
        5,
        8,
        8,
        4,
        5,
        8,
        8,
        4,
        5,
        8,
        11,
        4,
        8,
        10,
        11,
        4,
        9,
        12,
        16,
        4,
        9,
        16,
        16,
        6,
        10,
        12,
        18,
        6,
        10,
        17,
        16,
        6,
        11,
        16,
        19,
        6,
        13,
        18,
        21,
        7,
        14,
        21,
        25,
        8,
        16,
        20,
        25,
        8,
        17,
        23,
        25,
        9,
        17,
        23,
        34,
        9,
        18,
        25,
        30,
        10,
        20,
        27,
        32,
        12,
        21,
        29,
        35,
        12,
        23,
        34,
        37,
        12,
        25,
        34,
        40,
        13,
        26,
        35,
        42,
        14,
        28,
        38,
        45,
        15,
        29,
        40,
        48,
        16,
        31,
        43,
        51,
        17,
        33,
        45,
        54,
        18,
        35,
        48,
        57,
        19,
        37,
        51,
        60,
        19,
        38,
        53,
        63,
        20,
        40,
        56,
        66,
        21,
        43,
        59,
        70,
        22,
        45,
        62,
        74,
        24,
        47,
        65,
        77,
        25,
        49,
        68,
        81
      ];
      var EC_CODEWORDS_TABLE = [
        // L  M  Q  H
        7,
        10,
        13,
        17,
        10,
        16,
        22,
        28,
        15,
        26,
        36,
        44,
        20,
        36,
        52,
        64,
        26,
        48,
        72,
        88,
        36,
        64,
        96,
        112,
        40,
        72,
        108,
        130,
        48,
        88,
        132,
        156,
        60,
        110,
        160,
        192,
        72,
        130,
        192,
        224,
        80,
        150,
        224,
        264,
        96,
        176,
        260,
        308,
        104,
        198,
        288,
        352,
        120,
        216,
        320,
        384,
        132,
        240,
        360,
        432,
        144,
        280,
        408,
        480,
        168,
        308,
        448,
        532,
        180,
        338,
        504,
        588,
        196,
        364,
        546,
        650,
        224,
        416,
        600,
        700,
        224,
        442,
        644,
        750,
        252,
        476,
        690,
        816,
        270,
        504,
        750,
        900,
        300,
        560,
        810,
        960,
        312,
        588,
        870,
        1050,
        336,
        644,
        952,
        1110,
        360,
        700,
        1020,
        1200,
        390,
        728,
        1050,
        1260,
        420,
        784,
        1140,
        1350,
        450,
        812,
        1200,
        1440,
        480,
        868,
        1290,
        1530,
        510,
        924,
        1350,
        1620,
        540,
        980,
        1440,
        1710,
        570,
        1036,
        1530,
        1800,
        570,
        1064,
        1590,
        1890,
        600,
        1120,
        1680,
        1980,
        630,
        1204,
        1770,
        2100,
        660,
        1260,
        1860,
        2220,
        720,
        1316,
        1950,
        2310,
        750,
        1372,
        2040,
        2430
      ];
      exports.getBlocksCount = function getBlocksCount(version, errorCorrectionLevel) {
        switch (errorCorrectionLevel) {
          case ECLevel.L:
            return EC_BLOCKS_TABLE[(version - 1) * 4 + 0];
          case ECLevel.M:
            return EC_BLOCKS_TABLE[(version - 1) * 4 + 1];
          case ECLevel.Q:
            return EC_BLOCKS_TABLE[(version - 1) * 4 + 2];
          case ECLevel.H:
            return EC_BLOCKS_TABLE[(version - 1) * 4 + 3];
          default:
            return void 0;
        }
      };
      exports.getTotalCodewordsCount = function getTotalCodewordsCount(version, errorCorrectionLevel) {
        switch (errorCorrectionLevel) {
          case ECLevel.L:
            return EC_CODEWORDS_TABLE[(version - 1) * 4 + 0];
          case ECLevel.M:
            return EC_CODEWORDS_TABLE[(version - 1) * 4 + 1];
          case ECLevel.Q:
            return EC_CODEWORDS_TABLE[(version - 1) * 4 + 2];
          case ECLevel.H:
            return EC_CODEWORDS_TABLE[(version - 1) * 4 + 3];
          default:
            return void 0;
        }
      };
    }
  });

  // node_modules/qrcode/lib/core/galois-field.js
  var require_galois_field = __commonJS({
    "node_modules/qrcode/lib/core/galois-field.js"(exports) {
      var EXP_TABLE = new Uint8Array(512);
      var LOG_TABLE = new Uint8Array(256);
      (function initTables() {
        let x = 1;
        for (let i = 0; i < 255; i++) {
          EXP_TABLE[i] = x;
          LOG_TABLE[x] = i;
          x <<= 1;
          if (x & 256) {
            x ^= 285;
          }
        }
        for (let i = 255; i < 512; i++) {
          EXP_TABLE[i] = EXP_TABLE[i - 255];
        }
      })();
      exports.log = function log(n) {
        if (n < 1) throw new Error("log(" + n + ")");
        return LOG_TABLE[n];
      };
      exports.exp = function exp(n) {
        return EXP_TABLE[n];
      };
      exports.mul = function mul(x, y) {
        if (x === 0 || y === 0) return 0;
        return EXP_TABLE[LOG_TABLE[x] + LOG_TABLE[y]];
      };
    }
  });

  // node_modules/qrcode/lib/core/polynomial.js
  var require_polynomial = __commonJS({
    "node_modules/qrcode/lib/core/polynomial.js"(exports) {
      var GF = require_galois_field();
      exports.mul = function mul(p1, p2) {
        const coeff = new Uint8Array(p1.length + p2.length - 1);
        for (let i = 0; i < p1.length; i++) {
          for (let j = 0; j < p2.length; j++) {
            coeff[i + j] ^= GF.mul(p1[i], p2[j]);
          }
        }
        return coeff;
      };
      exports.mod = function mod(divident, divisor) {
        let result = new Uint8Array(divident);
        while (result.length - divisor.length >= 0) {
          const coeff = result[0];
          for (let i = 0; i < divisor.length; i++) {
            result[i] ^= GF.mul(divisor[i], coeff);
          }
          let offset = 0;
          while (offset < result.length && result[offset] === 0) offset++;
          result = result.slice(offset);
        }
        return result;
      };
      exports.generateECPolynomial = function generateECPolynomial(degree) {
        let poly = new Uint8Array([1]);
        for (let i = 0; i < degree; i++) {
          poly = exports.mul(poly, new Uint8Array([1, GF.exp(i)]));
        }
        return poly;
      };
    }
  });

  // node_modules/qrcode/lib/core/reed-solomon-encoder.js
  var require_reed_solomon_encoder = __commonJS({
    "node_modules/qrcode/lib/core/reed-solomon-encoder.js"(exports, module) {
      var Polynomial = require_polynomial();
      function ReedSolomonEncoder(degree) {
        this.genPoly = void 0;
        this.degree = degree;
        if (this.degree) this.initialize(this.degree);
      }
      ReedSolomonEncoder.prototype.initialize = function initialize(degree) {
        this.degree = degree;
        this.genPoly = Polynomial.generateECPolynomial(this.degree);
      };
      ReedSolomonEncoder.prototype.encode = function encode(data) {
        if (!this.genPoly) {
          throw new Error("Encoder not initialized");
        }
        const paddedData = new Uint8Array(data.length + this.degree);
        paddedData.set(data);
        const remainder = Polynomial.mod(paddedData, this.genPoly);
        const start = this.degree - remainder.length;
        if (start > 0) {
          const buff = new Uint8Array(this.degree);
          buff.set(remainder, start);
          return buff;
        }
        return remainder;
      };
      module.exports = ReedSolomonEncoder;
    }
  });

  // node_modules/qrcode/lib/core/version-check.js
  var require_version_check = __commonJS({
    "node_modules/qrcode/lib/core/version-check.js"(exports) {
      exports.isValid = function isValid(version) {
        return !isNaN(version) && version >= 1 && version <= 40;
      };
    }
  });

  // node_modules/qrcode/lib/core/regex.js
  var require_regex = __commonJS({
    "node_modules/qrcode/lib/core/regex.js"(exports) {
      var numeric = "[0-9]+";
      var alphanumeric = "[A-Z $%*+\\-./:]+";
      var kanji = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
      kanji = kanji.replace(/u/g, "\\u");
      var byte = "(?:(?![A-Z0-9 $%*+\\-./:]|" + kanji + ")(?:.|[\r\n]))+";
      exports.KANJI = new RegExp(kanji, "g");
      exports.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
      exports.BYTE = new RegExp(byte, "g");
      exports.NUMERIC = new RegExp(numeric, "g");
      exports.ALPHANUMERIC = new RegExp(alphanumeric, "g");
      var TEST_KANJI = new RegExp("^" + kanji + "$");
      var TEST_NUMERIC = new RegExp("^" + numeric + "$");
      var TEST_ALPHANUMERIC = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
      exports.testKanji = function testKanji(str) {
        return TEST_KANJI.test(str);
      };
      exports.testNumeric = function testNumeric(str) {
        return TEST_NUMERIC.test(str);
      };
      exports.testAlphanumeric = function testAlphanumeric(str) {
        return TEST_ALPHANUMERIC.test(str);
      };
    }
  });

  // node_modules/qrcode/lib/core/mode.js
  var require_mode = __commonJS({
    "node_modules/qrcode/lib/core/mode.js"(exports) {
      var VersionCheck = require_version_check();
      var Regex = require_regex();
      exports.NUMERIC = {
        id: "Numeric",
        bit: 1 << 0,
        ccBits: [10, 12, 14]
      };
      exports.ALPHANUMERIC = {
        id: "Alphanumeric",
        bit: 1 << 1,
        ccBits: [9, 11, 13]
      };
      exports.BYTE = {
        id: "Byte",
        bit: 1 << 2,
        ccBits: [8, 16, 16]
      };
      exports.KANJI = {
        id: "Kanji",
        bit: 1 << 3,
        ccBits: [8, 10, 12]
      };
      exports.MIXED = {
        bit: -1
      };
      exports.getCharCountIndicator = function getCharCountIndicator(mode, version) {
        if (!mode.ccBits) throw new Error("Invalid mode: " + mode);
        if (!VersionCheck.isValid(version)) {
          throw new Error("Invalid version: " + version);
        }
        if (version >= 1 && version < 10) return mode.ccBits[0];
        else if (version < 27) return mode.ccBits[1];
        return mode.ccBits[2];
      };
      exports.getBestModeForData = function getBestModeForData(dataStr) {
        if (Regex.testNumeric(dataStr)) return exports.NUMERIC;
        else if (Regex.testAlphanumeric(dataStr)) return exports.ALPHANUMERIC;
        else if (Regex.testKanji(dataStr)) return exports.KANJI;
        else return exports.BYTE;
      };
      exports.toString = function toString(mode) {
        if (mode && mode.id) return mode.id;
        throw new Error("Invalid mode");
      };
      exports.isValid = function isValid(mode) {
        return mode && mode.bit && mode.ccBits;
      };
      function fromString(string) {
        if (typeof string !== "string") {
          throw new Error("Param is not a string");
        }
        const lcStr = string.toLowerCase();
        switch (lcStr) {
          case "numeric":
            return exports.NUMERIC;
          case "alphanumeric":
            return exports.ALPHANUMERIC;
          case "kanji":
            return exports.KANJI;
          case "byte":
            return exports.BYTE;
          default:
            throw new Error("Unknown mode: " + string);
        }
      }
      exports.from = function from(value, defaultValue) {
        if (exports.isValid(value)) {
          return value;
        }
        try {
          return fromString(value);
        } catch (e) {
          return defaultValue;
        }
      };
    }
  });

  // node_modules/qrcode/lib/core/version.js
  var require_version = __commonJS({
    "node_modules/qrcode/lib/core/version.js"(exports) {
      var Utils = require_utils();
      var ECCode = require_error_correction_code();
      var ECLevel = require_error_correction_level();
      var Mode = require_mode();
      var VersionCheck = require_version_check();
      var G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
      var G18_BCH = Utils.getBCHDigit(G18);
      function getBestVersionForDataLength(mode, length, errorCorrectionLevel) {
        for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
          if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, mode)) {
            return currentVersion;
          }
        }
        return void 0;
      }
      function getReservedBitsCount(mode, version) {
        return Mode.getCharCountIndicator(mode, version) + 4;
      }
      function getTotalBitsFromDataArray(segments, version) {
        let totalBits = 0;
        segments.forEach(function(data) {
          const reservedBits = getReservedBitsCount(data.mode, version);
          totalBits += reservedBits + data.getBitsLength();
        });
        return totalBits;
      }
      function getBestVersionForMixedData(segments, errorCorrectionLevel) {
        for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
          const length = getTotalBitsFromDataArray(segments, currentVersion);
          if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, Mode.MIXED)) {
            return currentVersion;
          }
        }
        return void 0;
      }
      exports.from = function from(value, defaultValue) {
        if (VersionCheck.isValid(value)) {
          return parseInt(value, 10);
        }
        return defaultValue;
      };
      exports.getCapacity = function getCapacity(version, errorCorrectionLevel, mode) {
        if (!VersionCheck.isValid(version)) {
          throw new Error("Invalid QR Code version");
        }
        if (typeof mode === "undefined") mode = Mode.BYTE;
        const totalCodewords = Utils.getSymbolTotalCodewords(version);
        const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
        const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
        if (mode === Mode.MIXED) return dataTotalCodewordsBits;
        const usableBits = dataTotalCodewordsBits - getReservedBitsCount(mode, version);
        switch (mode) {
          case Mode.NUMERIC:
            return Math.floor(usableBits / 10 * 3);
          case Mode.ALPHANUMERIC:
            return Math.floor(usableBits / 11 * 2);
          case Mode.KANJI:
            return Math.floor(usableBits / 13);
          case Mode.BYTE:
          default:
            return Math.floor(usableBits / 8);
        }
      };
      exports.getBestVersionForData = function getBestVersionForData(data, errorCorrectionLevel) {
        let seg;
        const ecl = ECLevel.from(errorCorrectionLevel, ECLevel.M);
        if (Array.isArray(data)) {
          if (data.length > 1) {
            return getBestVersionForMixedData(data, ecl);
          }
          if (data.length === 0) {
            return 1;
          }
          seg = data[0];
        } else {
          seg = data;
        }
        return getBestVersionForDataLength(seg.mode, seg.getLength(), ecl);
      };
      exports.getEncodedBits = function getEncodedBits(version) {
        if (!VersionCheck.isValid(version) || version < 7) {
          throw new Error("Invalid QR Code version");
        }
        let d = version << 12;
        while (Utils.getBCHDigit(d) - G18_BCH >= 0) {
          d ^= G18 << Utils.getBCHDigit(d) - G18_BCH;
        }
        return version << 12 | d;
      };
    }
  });

  // node_modules/qrcode/lib/core/format-info.js
  var require_format_info = __commonJS({
    "node_modules/qrcode/lib/core/format-info.js"(exports) {
      var Utils = require_utils();
      var G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
      var G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
      var G15_BCH = Utils.getBCHDigit(G15);
      exports.getEncodedBits = function getEncodedBits(errorCorrectionLevel, mask) {
        const data = errorCorrectionLevel.bit << 3 | mask;
        let d = data << 10;
        while (Utils.getBCHDigit(d) - G15_BCH >= 0) {
          d ^= G15 << Utils.getBCHDigit(d) - G15_BCH;
        }
        return (data << 10 | d) ^ G15_MASK;
      };
    }
  });

  // node_modules/qrcode/lib/core/numeric-data.js
  var require_numeric_data = __commonJS({
    "node_modules/qrcode/lib/core/numeric-data.js"(exports, module) {
      var Mode = require_mode();
      function NumericData(data) {
        this.mode = Mode.NUMERIC;
        this.data = data.toString();
      }
      NumericData.getBitsLength = function getBitsLength(length) {
        return 10 * Math.floor(length / 3) + (length % 3 ? length % 3 * 3 + 1 : 0);
      };
      NumericData.prototype.getLength = function getLength() {
        return this.data.length;
      };
      NumericData.prototype.getBitsLength = function getBitsLength() {
        return NumericData.getBitsLength(this.data.length);
      };
      NumericData.prototype.write = function write(bitBuffer) {
        let i, group, value;
        for (i = 0; i + 3 <= this.data.length; i += 3) {
          group = this.data.substr(i, 3);
          value = parseInt(group, 10);
          bitBuffer.put(value, 10);
        }
        const remainingNum = this.data.length - i;
        if (remainingNum > 0) {
          group = this.data.substr(i);
          value = parseInt(group, 10);
          bitBuffer.put(value, remainingNum * 3 + 1);
        }
      };
      module.exports = NumericData;
    }
  });

  // node_modules/qrcode/lib/core/alphanumeric-data.js
  var require_alphanumeric_data = __commonJS({
    "node_modules/qrcode/lib/core/alphanumeric-data.js"(exports, module) {
      var Mode = require_mode();
      var ALPHA_NUM_CHARS = [
        "0",
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "A",
        "B",
        "C",
        "D",
        "E",
        "F",
        "G",
        "H",
        "I",
        "J",
        "K",
        "L",
        "M",
        "N",
        "O",
        "P",
        "Q",
        "R",
        "S",
        "T",
        "U",
        "V",
        "W",
        "X",
        "Y",
        "Z",
        " ",
        "$",
        "%",
        "*",
        "+",
        "-",
        ".",
        "/",
        ":"
      ];
      function AlphanumericData(data) {
        this.mode = Mode.ALPHANUMERIC;
        this.data = data;
      }
      AlphanumericData.getBitsLength = function getBitsLength(length) {
        return 11 * Math.floor(length / 2) + 6 * (length % 2);
      };
      AlphanumericData.prototype.getLength = function getLength() {
        return this.data.length;
      };
      AlphanumericData.prototype.getBitsLength = function getBitsLength() {
        return AlphanumericData.getBitsLength(this.data.length);
      };
      AlphanumericData.prototype.write = function write(bitBuffer) {
        let i;
        for (i = 0; i + 2 <= this.data.length; i += 2) {
          let value = ALPHA_NUM_CHARS.indexOf(this.data[i]) * 45;
          value += ALPHA_NUM_CHARS.indexOf(this.data[i + 1]);
          bitBuffer.put(value, 11);
        }
        if (this.data.length % 2) {
          bitBuffer.put(ALPHA_NUM_CHARS.indexOf(this.data[i]), 6);
        }
      };
      module.exports = AlphanumericData;
    }
  });

  // node_modules/qrcode/lib/core/byte-data.js
  var require_byte_data = __commonJS({
    "node_modules/qrcode/lib/core/byte-data.js"(exports, module) {
      var Mode = require_mode();
      function ByteData(data) {
        this.mode = Mode.BYTE;
        if (typeof data === "string") {
          this.data = new TextEncoder().encode(data);
        } else {
          this.data = new Uint8Array(data);
        }
      }
      ByteData.getBitsLength = function getBitsLength(length) {
        return length * 8;
      };
      ByteData.prototype.getLength = function getLength() {
        return this.data.length;
      };
      ByteData.prototype.getBitsLength = function getBitsLength() {
        return ByteData.getBitsLength(this.data.length);
      };
      ByteData.prototype.write = function(bitBuffer) {
        for (let i = 0, l = this.data.length; i < l; i++) {
          bitBuffer.put(this.data[i], 8);
        }
      };
      module.exports = ByteData;
    }
  });

  // node_modules/qrcode/lib/core/kanji-data.js
  var require_kanji_data = __commonJS({
    "node_modules/qrcode/lib/core/kanji-data.js"(exports, module) {
      var Mode = require_mode();
      var Utils = require_utils();
      function KanjiData(data) {
        this.mode = Mode.KANJI;
        this.data = data;
      }
      KanjiData.getBitsLength = function getBitsLength(length) {
        return length * 13;
      };
      KanjiData.prototype.getLength = function getLength() {
        return this.data.length;
      };
      KanjiData.prototype.getBitsLength = function getBitsLength() {
        return KanjiData.getBitsLength(this.data.length);
      };
      KanjiData.prototype.write = function(bitBuffer) {
        let i;
        for (i = 0; i < this.data.length; i++) {
          let value = Utils.toSJIS(this.data[i]);
          if (value >= 33088 && value <= 40956) {
            value -= 33088;
          } else if (value >= 57408 && value <= 60351) {
            value -= 49472;
          } else {
            throw new Error(
              "Invalid SJIS character: " + this.data[i] + "\nMake sure your charset is UTF-8"
            );
          }
          value = (value >>> 8 & 255) * 192 + (value & 255);
          bitBuffer.put(value, 13);
        }
      };
      module.exports = KanjiData;
    }
  });

  // node_modules/dijkstrajs/dijkstra.js
  var require_dijkstra = __commonJS({
    "node_modules/dijkstrajs/dijkstra.js"(exports, module) {
      "use strict";
      var dijkstra = {
        single_source_shortest_paths: function(graph, s, d) {
          var predecessors = {};
          var costs = {};
          costs[s] = 0;
          var open = dijkstra.PriorityQueue.make();
          open.push(s, 0);
          var closest, u, v, cost_of_s_to_u, adjacent_nodes, cost_of_e, cost_of_s_to_u_plus_cost_of_e, cost_of_s_to_v, first_visit;
          while (!open.empty()) {
            closest = open.pop();
            u = closest.value;
            cost_of_s_to_u = closest.cost;
            adjacent_nodes = graph[u] || {};
            for (v in adjacent_nodes) {
              if (adjacent_nodes.hasOwnProperty(v)) {
                cost_of_e = adjacent_nodes[v];
                cost_of_s_to_u_plus_cost_of_e = cost_of_s_to_u + cost_of_e;
                cost_of_s_to_v = costs[v];
                first_visit = typeof costs[v] === "undefined";
                if (first_visit || cost_of_s_to_v > cost_of_s_to_u_plus_cost_of_e) {
                  costs[v] = cost_of_s_to_u_plus_cost_of_e;
                  open.push(v, cost_of_s_to_u_plus_cost_of_e);
                  predecessors[v] = u;
                }
              }
            }
          }
          if (typeof d !== "undefined" && typeof costs[d] === "undefined") {
            var msg = ["Could not find a path from ", s, " to ", d, "."].join("");
            throw new Error(msg);
          }
          return predecessors;
        },
        extract_shortest_path_from_predecessor_list: function(predecessors, d) {
          var nodes = [];
          var u = d;
          var predecessor;
          while (u) {
            nodes.push(u);
            predecessor = predecessors[u];
            u = predecessors[u];
          }
          nodes.reverse();
          return nodes;
        },
        find_path: function(graph, s, d) {
          var predecessors = dijkstra.single_source_shortest_paths(graph, s, d);
          return dijkstra.extract_shortest_path_from_predecessor_list(
            predecessors,
            d
          );
        },
        /**
         * A very naive priority queue implementation.
         */
        PriorityQueue: {
          make: function(opts) {
            var T = dijkstra.PriorityQueue, t = {}, key;
            opts = opts || {};
            for (key in T) {
              if (T.hasOwnProperty(key)) {
                t[key] = T[key];
              }
            }
            t.queue = [];
            t.sorter = opts.sorter || T.default_sorter;
            return t;
          },
          default_sorter: function(a, b) {
            return a.cost - b.cost;
          },
          /**
           * Add a new item to the queue and ensure the highest priority element
           * is at the front of the queue.
           */
          push: function(value, cost) {
            var item = { value, cost };
            this.queue.push(item);
            this.queue.sort(this.sorter);
          },
          /**
           * Return the highest priority element in the queue.
           */
          pop: function() {
            return this.queue.shift();
          },
          empty: function() {
            return this.queue.length === 0;
          }
        }
      };
      if (typeof module !== "undefined") {
        module.exports = dijkstra;
      }
    }
  });

  // node_modules/qrcode/lib/core/segments.js
  var require_segments = __commonJS({
    "node_modules/qrcode/lib/core/segments.js"(exports) {
      var Mode = require_mode();
      var NumericData = require_numeric_data();
      var AlphanumericData = require_alphanumeric_data();
      var ByteData = require_byte_data();
      var KanjiData = require_kanji_data();
      var Regex = require_regex();
      var Utils = require_utils();
      var dijkstra = require_dijkstra();
      function getStringByteLength(str) {
        return unescape(encodeURIComponent(str)).length;
      }
      function getSegments(regex, mode, str) {
        const segments = [];
        let result;
        while ((result = regex.exec(str)) !== null) {
          segments.push({
            data: result[0],
            index: result.index,
            mode,
            length: result[0].length
          });
        }
        return segments;
      }
      function getSegmentsFromString(dataStr) {
        const numSegs = getSegments(Regex.NUMERIC, Mode.NUMERIC, dataStr);
        const alphaNumSegs = getSegments(Regex.ALPHANUMERIC, Mode.ALPHANUMERIC, dataStr);
        let byteSegs;
        let kanjiSegs;
        if (Utils.isKanjiModeEnabled()) {
          byteSegs = getSegments(Regex.BYTE, Mode.BYTE, dataStr);
          kanjiSegs = getSegments(Regex.KANJI, Mode.KANJI, dataStr);
        } else {
          byteSegs = getSegments(Regex.BYTE_KANJI, Mode.BYTE, dataStr);
          kanjiSegs = [];
        }
        const segs = numSegs.concat(alphaNumSegs, byteSegs, kanjiSegs);
        return segs.sort(function(s1, s2) {
          return s1.index - s2.index;
        }).map(function(obj) {
          return {
            data: obj.data,
            mode: obj.mode,
            length: obj.length
          };
        });
      }
      function getSegmentBitsLength(length, mode) {
        switch (mode) {
          case Mode.NUMERIC:
            return NumericData.getBitsLength(length);
          case Mode.ALPHANUMERIC:
            return AlphanumericData.getBitsLength(length);
          case Mode.KANJI:
            return KanjiData.getBitsLength(length);
          case Mode.BYTE:
            return ByteData.getBitsLength(length);
        }
      }
      function mergeSegments(segs) {
        return segs.reduce(function(acc, curr) {
          const prevSeg = acc.length - 1 >= 0 ? acc[acc.length - 1] : null;
          if (prevSeg && prevSeg.mode === curr.mode) {
            acc[acc.length - 1].data += curr.data;
            return acc;
          }
          acc.push(curr);
          return acc;
        }, []);
      }
      function buildNodes(segs) {
        const nodes = [];
        for (let i = 0; i < segs.length; i++) {
          const seg = segs[i];
          switch (seg.mode) {
            case Mode.NUMERIC:
              nodes.push([
                seg,
                { data: seg.data, mode: Mode.ALPHANUMERIC, length: seg.length },
                { data: seg.data, mode: Mode.BYTE, length: seg.length }
              ]);
              break;
            case Mode.ALPHANUMERIC:
              nodes.push([
                seg,
                { data: seg.data, mode: Mode.BYTE, length: seg.length }
              ]);
              break;
            case Mode.KANJI:
              nodes.push([
                seg,
                { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
              ]);
              break;
            case Mode.BYTE:
              nodes.push([
                { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
              ]);
          }
        }
        return nodes;
      }
      function buildGraph(nodes, version) {
        const table = {};
        const graph = { start: {} };
        let prevNodeIds = ["start"];
        for (let i = 0; i < nodes.length; i++) {
          const nodeGroup = nodes[i];
          const currentNodeIds = [];
          for (let j = 0; j < nodeGroup.length; j++) {
            const node = nodeGroup[j];
            const key = "" + i + j;
            currentNodeIds.push(key);
            table[key] = { node, lastCount: 0 };
            graph[key] = {};
            for (let n = 0; n < prevNodeIds.length; n++) {
              const prevNodeId = prevNodeIds[n];
              if (table[prevNodeId] && table[prevNodeId].node.mode === node.mode) {
                graph[prevNodeId][key] = getSegmentBitsLength(table[prevNodeId].lastCount + node.length, node.mode) - getSegmentBitsLength(table[prevNodeId].lastCount, node.mode);
                table[prevNodeId].lastCount += node.length;
              } else {
                if (table[prevNodeId]) table[prevNodeId].lastCount = node.length;
                graph[prevNodeId][key] = getSegmentBitsLength(node.length, node.mode) + 4 + Mode.getCharCountIndicator(node.mode, version);
              }
            }
          }
          prevNodeIds = currentNodeIds;
        }
        for (let n = 0; n < prevNodeIds.length; n++) {
          graph[prevNodeIds[n]].end = 0;
        }
        return { map: graph, table };
      }
      function buildSingleSegment(data, modesHint) {
        let mode;
        const bestMode = Mode.getBestModeForData(data);
        mode = Mode.from(modesHint, bestMode);
        if (mode !== Mode.BYTE && mode.bit < bestMode.bit) {
          throw new Error('"' + data + '" cannot be encoded with mode ' + Mode.toString(mode) + ".\n Suggested mode is: " + Mode.toString(bestMode));
        }
        if (mode === Mode.KANJI && !Utils.isKanjiModeEnabled()) {
          mode = Mode.BYTE;
        }
        switch (mode) {
          case Mode.NUMERIC:
            return new NumericData(data);
          case Mode.ALPHANUMERIC:
            return new AlphanumericData(data);
          case Mode.KANJI:
            return new KanjiData(data);
          case Mode.BYTE:
            return new ByteData(data);
        }
      }
      exports.fromArray = function fromArray(array) {
        return array.reduce(function(acc, seg) {
          if (typeof seg === "string") {
            acc.push(buildSingleSegment(seg, null));
          } else if (seg.data) {
            acc.push(buildSingleSegment(seg.data, seg.mode));
          }
          return acc;
        }, []);
      };
      exports.fromString = function fromString(data, version) {
        const segs = getSegmentsFromString(data, Utils.isKanjiModeEnabled());
        const nodes = buildNodes(segs);
        const graph = buildGraph(nodes, version);
        const path2 = dijkstra.find_path(graph.map, "start", "end");
        const optimizedSegs = [];
        for (let i = 1; i < path2.length - 1; i++) {
          optimizedSegs.push(graph.table[path2[i]].node);
        }
        return exports.fromArray(mergeSegments(optimizedSegs));
      };
      exports.rawSplit = function rawSplit(data) {
        return exports.fromArray(
          getSegmentsFromString(data, Utils.isKanjiModeEnabled())
        );
      };
    }
  });

  // node_modules/qrcode/lib/core/qrcode.js
  var require_qrcode = __commonJS({
    "node_modules/qrcode/lib/core/qrcode.js"(exports) {
      var Utils = require_utils();
      var ECLevel = require_error_correction_level();
      var BitBuffer = require_bit_buffer();
      var BitMatrix = require_bit_matrix();
      var AlignmentPattern = require_alignment_pattern();
      var FinderPattern = require_finder_pattern();
      var MaskPattern = require_mask_pattern();
      var ECCode = require_error_correction_code();
      var ReedSolomonEncoder = require_reed_solomon_encoder();
      var Version = require_version();
      var FormatInfo = require_format_info();
      var Mode = require_mode();
      var Segments = require_segments();
      function setupFinderPattern(matrix, version) {
        const size = matrix.size;
        const pos = FinderPattern.getPositions(version);
        for (let i = 0; i < pos.length; i++) {
          const row = pos[i][0];
          const col = pos[i][1];
          for (let r = -1; r <= 7; r++) {
            if (row + r <= -1 || size <= row + r) continue;
            for (let c = -1; c <= 7; c++) {
              if (col + c <= -1 || size <= col + c) continue;
              if (r >= 0 && r <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (r === 0 || r === 6) || r >= 2 && r <= 4 && c >= 2 && c <= 4) {
                matrix.set(row + r, col + c, true, true);
              } else {
                matrix.set(row + r, col + c, false, true);
              }
            }
          }
        }
      }
      function setupTimingPattern(matrix) {
        const size = matrix.size;
        for (let r = 8; r < size - 8; r++) {
          const value = r % 2 === 0;
          matrix.set(r, 6, value, true);
          matrix.set(6, r, value, true);
        }
      }
      function setupAlignmentPattern(matrix, version) {
        const pos = AlignmentPattern.getPositions(version);
        for (let i = 0; i < pos.length; i++) {
          const row = pos[i][0];
          const col = pos[i][1];
          for (let r = -2; r <= 2; r++) {
            for (let c = -2; c <= 2; c++) {
              if (r === -2 || r === 2 || c === -2 || c === 2 || r === 0 && c === 0) {
                matrix.set(row + r, col + c, true, true);
              } else {
                matrix.set(row + r, col + c, false, true);
              }
            }
          }
        }
      }
      function setupVersionInfo(matrix, version) {
        const size = matrix.size;
        const bits = Version.getEncodedBits(version);
        let row, col, mod;
        for (let i = 0; i < 18; i++) {
          row = Math.floor(i / 3);
          col = i % 3 + size - 8 - 3;
          mod = (bits >> i & 1) === 1;
          matrix.set(row, col, mod, true);
          matrix.set(col, row, mod, true);
        }
      }
      function setupFormatInfo(matrix, errorCorrectionLevel, maskPattern) {
        const size = matrix.size;
        const bits = FormatInfo.getEncodedBits(errorCorrectionLevel, maskPattern);
        let i, mod;
        for (i = 0; i < 15; i++) {
          mod = (bits >> i & 1) === 1;
          if (i < 6) {
            matrix.set(i, 8, mod, true);
          } else if (i < 8) {
            matrix.set(i + 1, 8, mod, true);
          } else {
            matrix.set(size - 15 + i, 8, mod, true);
          }
          if (i < 8) {
            matrix.set(8, size - i - 1, mod, true);
          } else if (i < 9) {
            matrix.set(8, 15 - i - 1 + 1, mod, true);
          } else {
            matrix.set(8, 15 - i - 1, mod, true);
          }
        }
        matrix.set(size - 8, 8, 1, true);
      }
      function setupData(matrix, data) {
        const size = matrix.size;
        let inc = -1;
        let row = size - 1;
        let bitIndex = 7;
        let byteIndex = 0;
        for (let col = size - 1; col > 0; col -= 2) {
          if (col === 6) col--;
          while (true) {
            for (let c = 0; c < 2; c++) {
              if (!matrix.isReserved(row, col - c)) {
                let dark = false;
                if (byteIndex < data.length) {
                  dark = (data[byteIndex] >>> bitIndex & 1) === 1;
                }
                matrix.set(row, col - c, dark);
                bitIndex--;
                if (bitIndex === -1) {
                  byteIndex++;
                  bitIndex = 7;
                }
              }
            }
            row += inc;
            if (row < 0 || size <= row) {
              row -= inc;
              inc = -inc;
              break;
            }
          }
        }
      }
      function createData(version, errorCorrectionLevel, segments) {
        const buffer = new BitBuffer();
        segments.forEach(function(data) {
          buffer.put(data.mode.bit, 4);
          buffer.put(data.getLength(), Mode.getCharCountIndicator(data.mode, version));
          data.write(buffer);
        });
        const totalCodewords = Utils.getSymbolTotalCodewords(version);
        const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
        const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
        if (buffer.getLengthInBits() + 4 <= dataTotalCodewordsBits) {
          buffer.put(0, 4);
        }
        while (buffer.getLengthInBits() % 8 !== 0) {
          buffer.putBit(0);
        }
        const remainingByte = (dataTotalCodewordsBits - buffer.getLengthInBits()) / 8;
        for (let i = 0; i < remainingByte; i++) {
          buffer.put(i % 2 ? 17 : 236, 8);
        }
        return createCodewords(buffer, version, errorCorrectionLevel);
      }
      function createCodewords(bitBuffer, version, errorCorrectionLevel) {
        const totalCodewords = Utils.getSymbolTotalCodewords(version);
        const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
        const dataTotalCodewords = totalCodewords - ecTotalCodewords;
        const ecTotalBlocks = ECCode.getBlocksCount(version, errorCorrectionLevel);
        const blocksInGroup2 = totalCodewords % ecTotalBlocks;
        const blocksInGroup1 = ecTotalBlocks - blocksInGroup2;
        const totalCodewordsInGroup1 = Math.floor(totalCodewords / ecTotalBlocks);
        const dataCodewordsInGroup1 = Math.floor(dataTotalCodewords / ecTotalBlocks);
        const dataCodewordsInGroup2 = dataCodewordsInGroup1 + 1;
        const ecCount = totalCodewordsInGroup1 - dataCodewordsInGroup1;
        const rs = new ReedSolomonEncoder(ecCount);
        let offset = 0;
        const dcData = new Array(ecTotalBlocks);
        const ecData = new Array(ecTotalBlocks);
        let maxDataSize = 0;
        const buffer = new Uint8Array(bitBuffer.buffer);
        for (let b = 0; b < ecTotalBlocks; b++) {
          const dataSize = b < blocksInGroup1 ? dataCodewordsInGroup1 : dataCodewordsInGroup2;
          dcData[b] = buffer.slice(offset, offset + dataSize);
          ecData[b] = rs.encode(dcData[b]);
          offset += dataSize;
          maxDataSize = Math.max(maxDataSize, dataSize);
        }
        const data = new Uint8Array(totalCodewords);
        let index = 0;
        let i, r;
        for (i = 0; i < maxDataSize; i++) {
          for (r = 0; r < ecTotalBlocks; r++) {
            if (i < dcData[r].length) {
              data[index++] = dcData[r][i];
            }
          }
        }
        for (i = 0; i < ecCount; i++) {
          for (r = 0; r < ecTotalBlocks; r++) {
            data[index++] = ecData[r][i];
          }
        }
        return data;
      }
      function createSymbol(data, version, errorCorrectionLevel, maskPattern) {
        let segments;
        if (Array.isArray(data)) {
          segments = Segments.fromArray(data);
        } else if (typeof data === "string") {
          let estimatedVersion = version;
          if (!estimatedVersion) {
            const rawSegments = Segments.rawSplit(data);
            estimatedVersion = Version.getBestVersionForData(rawSegments, errorCorrectionLevel);
          }
          segments = Segments.fromString(data, estimatedVersion || 40);
        } else {
          throw new Error("Invalid data");
        }
        const bestVersion = Version.getBestVersionForData(segments, errorCorrectionLevel);
        if (!bestVersion) {
          throw new Error("The amount of data is too big to be stored in a QR Code");
        }
        if (!version) {
          version = bestVersion;
        } else if (version < bestVersion) {
          throw new Error(
            "\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: " + bestVersion + ".\n"
          );
        }
        const dataBits = createData(version, errorCorrectionLevel, segments);
        const moduleCount = Utils.getSymbolSize(version);
        const modules = new BitMatrix(moduleCount);
        setupFinderPattern(modules, version);
        setupTimingPattern(modules);
        setupAlignmentPattern(modules, version);
        setupFormatInfo(modules, errorCorrectionLevel, 0);
        if (version >= 7) {
          setupVersionInfo(modules, version);
        }
        setupData(modules, dataBits);
        if (isNaN(maskPattern)) {
          maskPattern = MaskPattern.getBestMask(
            modules,
            setupFormatInfo.bind(null, modules, errorCorrectionLevel)
          );
        }
        MaskPattern.applyMask(maskPattern, modules);
        setupFormatInfo(modules, errorCorrectionLevel, maskPattern);
        return {
          modules,
          version,
          errorCorrectionLevel,
          maskPattern,
          segments
        };
      }
      exports.create = function create(data, options) {
        if (typeof data === "undefined" || data === "") {
          throw new Error("No input text");
        }
        let errorCorrectionLevel = ECLevel.M;
        let version;
        let mask;
        if (typeof options !== "undefined") {
          errorCorrectionLevel = ECLevel.from(options.errorCorrectionLevel, ECLevel.M);
          version = Version.from(options.version);
          mask = MaskPattern.from(options.maskPattern);
          if (options.toSJISFunc) {
            Utils.setToSJISFunction(options.toSJISFunc);
          }
        }
        return createSymbol(data, version, errorCorrectionLevel, mask);
      };
    }
  });

  // node_modules/qrcode/lib/renderer/utils.js
  var require_utils2 = __commonJS({
    "node_modules/qrcode/lib/renderer/utils.js"(exports) {
      function hex2rgba(hex) {
        if (typeof hex === "number") {
          hex = hex.toString();
        }
        if (typeof hex !== "string") {
          throw new Error("Color should be defined as hex string");
        }
        let hexCode = hex.slice().replace("#", "").split("");
        if (hexCode.length < 3 || hexCode.length === 5 || hexCode.length > 8) {
          throw new Error("Invalid hex color: " + hex);
        }
        if (hexCode.length === 3 || hexCode.length === 4) {
          hexCode = Array.prototype.concat.apply([], hexCode.map(function(c) {
            return [c, c];
          }));
        }
        if (hexCode.length === 6) hexCode.push("F", "F");
        const hexValue = parseInt(hexCode.join(""), 16);
        return {
          r: hexValue >> 24 & 255,
          g: hexValue >> 16 & 255,
          b: hexValue >> 8 & 255,
          a: hexValue & 255,
          hex: "#" + hexCode.slice(0, 6).join("")
        };
      }
      exports.getOptions = function getOptions(options) {
        if (!options) options = {};
        if (!options.color) options.color = {};
        const margin = typeof options.margin === "undefined" || options.margin === null || options.margin < 0 ? 4 : options.margin;
        const width = options.width && options.width >= 21 ? options.width : void 0;
        const scale = options.scale || 4;
        return {
          width,
          scale: width ? 4 : scale,
          margin,
          color: {
            dark: hex2rgba(options.color.dark || "#000000ff"),
            light: hex2rgba(options.color.light || "#ffffffff")
          },
          type: options.type,
          rendererOpts: options.rendererOpts || {}
        };
      };
      exports.getScale = function getScale(qrSize, opts) {
        return opts.width && opts.width >= qrSize + opts.margin * 2 ? opts.width / (qrSize + opts.margin * 2) : opts.scale;
      };
      exports.getImageWidth = function getImageWidth(qrSize, opts) {
        const scale = exports.getScale(qrSize, opts);
        return Math.floor((qrSize + opts.margin * 2) * scale);
      };
      exports.qrToImageData = function qrToImageData(imgData, qr, opts) {
        const size = qr.modules.size;
        const data = qr.modules.data;
        const scale = exports.getScale(size, opts);
        const symbolSize = Math.floor((size + opts.margin * 2) * scale);
        const scaledMargin = opts.margin * scale;
        const palette = [opts.color.light, opts.color.dark];
        for (let i = 0; i < symbolSize; i++) {
          for (let j = 0; j < symbolSize; j++) {
            let posDst = (i * symbolSize + j) * 4;
            let pxColor = opts.color.light;
            if (i >= scaledMargin && j >= scaledMargin && i < symbolSize - scaledMargin && j < symbolSize - scaledMargin) {
              const iSrc = Math.floor((i - scaledMargin) / scale);
              const jSrc = Math.floor((j - scaledMargin) / scale);
              pxColor = palette[data[iSrc * size + jSrc] ? 1 : 0];
            }
            imgData[posDst++] = pxColor.r;
            imgData[posDst++] = pxColor.g;
            imgData[posDst++] = pxColor.b;
            imgData[posDst] = pxColor.a;
          }
        }
      };
    }
  });

  // node_modules/qrcode/lib/renderer/canvas.js
  var require_canvas = __commonJS({
    "node_modules/qrcode/lib/renderer/canvas.js"(exports) {
      var Utils = require_utils2();
      function clearCanvas(ctx2, canvas, size) {
        ctx2.clearRect(0, 0, canvas.width, canvas.height);
        if (!canvas.style) canvas.style = {};
        canvas.height = size;
        canvas.width = size;
        canvas.style.height = size + "px";
        canvas.style.width = size + "px";
      }
      function getCanvasElement() {
        try {
          return document.createElement("canvas");
        } catch (e) {
          throw new Error("You need to specify a canvas element");
        }
      }
      exports.render = function render(qrData, canvas, options) {
        let opts = options;
        let canvasEl = canvas;
        if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
          opts = canvas;
          canvas = void 0;
        }
        if (!canvas) {
          canvasEl = getCanvasElement();
        }
        opts = Utils.getOptions(opts);
        const size = Utils.getImageWidth(qrData.modules.size, opts);
        const ctx2 = canvasEl.getContext("2d");
        const image = ctx2.createImageData(size, size);
        Utils.qrToImageData(image.data, qrData, opts);
        clearCanvas(ctx2, canvasEl, size);
        ctx2.putImageData(image, 0, 0);
        return canvasEl;
      };
      exports.renderToDataURL = function renderToDataURL(qrData, canvas, options) {
        let opts = options;
        if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
          opts = canvas;
          canvas = void 0;
        }
        if (!opts) opts = {};
        const canvasEl = exports.render(qrData, canvas, opts);
        const type = opts.type || "image/png";
        const rendererOpts = opts.rendererOpts || {};
        return canvasEl.toDataURL(type, rendererOpts.quality);
      };
    }
  });

  // node_modules/qrcode/lib/renderer/svg-tag.js
  var require_svg_tag = __commonJS({
    "node_modules/qrcode/lib/renderer/svg-tag.js"(exports) {
      var Utils = require_utils2();
      function getColorAttrib(color, attrib) {
        const alpha = color.a / 255;
        const str = attrib + '="' + color.hex + '"';
        return alpha < 1 ? str + " " + attrib + '-opacity="' + alpha.toFixed(2).slice(1) + '"' : str;
      }
      function svgCmd(cmd, x, y) {
        let str = cmd + x;
        if (typeof y !== "undefined") str += " " + y;
        return str;
      }
      function qrToPath(data, size, margin) {
        let path2 = "";
        let moveBy = 0;
        let newRow = false;
        let lineLength = 0;
        for (let i = 0; i < data.length; i++) {
          const col = Math.floor(i % size);
          const row = Math.floor(i / size);
          if (!col && !newRow) newRow = true;
          if (data[i]) {
            lineLength++;
            if (!(i > 0 && col > 0 && data[i - 1])) {
              path2 += newRow ? svgCmd("M", col + margin, 0.5 + row + margin) : svgCmd("m", moveBy, 0);
              moveBy = 0;
              newRow = false;
            }
            if (!(col + 1 < size && data[i + 1])) {
              path2 += svgCmd("h", lineLength);
              lineLength = 0;
            }
          } else {
            moveBy++;
          }
        }
        return path2;
      }
      exports.render = function render(qrData, options, cb) {
        const opts = Utils.getOptions(options);
        const size = qrData.modules.size;
        const data = qrData.modules.data;
        const qrcodesize = size + opts.margin * 2;
        const bg = !opts.color.light.a ? "" : "<path " + getColorAttrib(opts.color.light, "fill") + ' d="M0 0h' + qrcodesize + "v" + qrcodesize + 'H0z"/>';
        const path2 = "<path " + getColorAttrib(opts.color.dark, "stroke") + ' d="' + qrToPath(data, size, opts.margin) + '"/>';
        const viewBox = 'viewBox="0 0 ' + qrcodesize + " " + qrcodesize + '"';
        const width = !opts.width ? "" : 'width="' + opts.width + '" height="' + opts.width + '" ';
        const svgTag = '<svg xmlns="http://www.w3.org/2000/svg" ' + width + viewBox + ' shape-rendering="crispEdges">' + bg + path2 + "</svg>\n";
        if (typeof cb === "function") {
          cb(null, svgTag);
        }
        return svgTag;
      };
    }
  });

  // node_modules/qrcode/lib/browser.js
  var require_browser = __commonJS({
    "node_modules/qrcode/lib/browser.js"(exports) {
      var canPromise = require_can_promise();
      var QRCode2 = require_qrcode();
      var CanvasRenderer = require_canvas();
      var SvgRenderer = require_svg_tag();
      function renderCanvas(renderFunc, canvas, text, opts, cb) {
        const args = [].slice.call(arguments, 1);
        const argsNum = args.length;
        const isLastArgCb = typeof args[argsNum - 1] === "function";
        if (!isLastArgCb && !canPromise()) {
          throw new Error("Callback required as last argument");
        }
        if (isLastArgCb) {
          if (argsNum < 2) {
            throw new Error("Too few arguments provided");
          }
          if (argsNum === 2) {
            cb = text;
            text = canvas;
            canvas = opts = void 0;
          } else if (argsNum === 3) {
            if (canvas.getContext && typeof cb === "undefined") {
              cb = opts;
              opts = void 0;
            } else {
              cb = opts;
              opts = text;
              text = canvas;
              canvas = void 0;
            }
          }
        } else {
          if (argsNum < 1) {
            throw new Error("Too few arguments provided");
          }
          if (argsNum === 1) {
            text = canvas;
            canvas = opts = void 0;
          } else if (argsNum === 2 && !canvas.getContext) {
            opts = text;
            text = canvas;
            canvas = void 0;
          }
          return new Promise(function(resolve, reject) {
            try {
              const data = QRCode2.create(text, opts);
              resolve(renderFunc(data, canvas, opts));
            } catch (e) {
              reject(e);
            }
          });
        }
        try {
          const data = QRCode2.create(text, opts);
          cb(null, renderFunc(data, canvas, opts));
        } catch (e) {
          cb(e);
        }
      }
      exports.create = QRCode2.create;
      exports.toCanvas = renderCanvas.bind(null, CanvasRenderer.render);
      exports.toDataURL = renderCanvas.bind(null, CanvasRenderer.renderToDataURL);
      exports.toString = renderCanvas.bind(null, function(data, _, opts) {
        return SvgRenderer.render(data, opts);
      });
    }
  });

  // prompts-zinger.js
  var require_prompts_zinger = __commonJS({
    "prompts-zinger.js"(exports, module) {
      var PROMPTS = [
        "The worst thing to hear your pilot say mid-flight",
        "A terrible name for a perfume",
        "What your fridge would say if it could talk",
        "The real reason the dinosaurs went extinct",
        "A rejected flavour of potato chips",
        "The worst thing to find in your shawarma",
        "A bad slogan for a dentist",
        "What cats are secretly plotting",
        "The least helpful thing a GPS could say",
        "A terrible theme for a wedding",
        "The worst superpower to have",
        "What the moon does when nobody is looking",
        "A rejected name for a new planet",
        "The worst thing to say on a first date",
        "A terrible thing to engrave on a trophy",
        "What your phone autocorrects 'I love you' to",
        "The world's most useless invention",
        "A bad name for a gym",
        "The worst advice a grandma could give",
        "What penguins argue about",
        "A strange thing to bring to a picnic",
        "The worst thing to yell during a magic show",
        "A new Olympic sport nobody asked for",
        "What aliens would review Earth as, in one line",
        "The worst flavour of ice cream",
        "A terrible name for a boat",
        "The real reason your Wi-Fi is slow",
        "What a camel thinks about all day",
        "The worst text to get from your boss at 2 a.m.",
        "A bad thing to name your first child",
        "The most awkward thing to say at a funeral",
        "A terrible tagline for a hospital",
        "What happens to the socks the dryer eats",
        "The worst thing to hear from your barber",
        "A suspicious item on a restaurant menu",
        "The worst theme park ride ever built",
        "What the 'skip ad' button really thinks of you",
        "A terrible name for a rock band",
        "The worst gift to give your mother-in-law",
        "What your plants say about you behind your back",
        "A bad excuse for being late to work",
        "The worst thing a robot vacuum could learn",
        "A useless feature for the next smartphone",
        "The least scary horror movie title",
        "The worst thing to discover in your grandpa's attic",
        "A terrible thing to write in a birthday card",
        "What sharks would put on their dating profile",
        "The worst possible name for a dog",
        "A new law that would make everyone cry",
        "The worst sound to hear in a dark parking lot",
        "A dish that should never be served at a buffet",
        "What a desert lizard dreams about",
        "The worst thing to say during a job interview",
        "A rejected emoji",
        "The secret ingredient in hotel breakfast eggs",
        "A bad name for a self-driving car company",
        "The worst thing to shout in a library",
        "What babies are really thinking",
        "The worst way to announce you're quitting",
        "A terrible thing to hear from your scuba buddy underwater",
        "The real reason pyramids are pointy",
        "A bad thing to name a cooking show",
        "The worst board game ever invented",
        "What your car thinks of your driving",
        "A terrible item to buy at an airport duty-free",
        "The worst voicemail greeting"
      ];
      var FINAL = [
        "Write the opening line of the world's worst novel",
        "Describe yourself to an alien in five words",
        "The title of the movie about this group of friends",
        "A fortune cookie message that should get the bakery shut down",
        "The last words you want on your tombstone",
        "Invent a holiday and describe how people celebrate it",
        "Write a one-line review of planet Earth",
        "The worst possible name for a hotel"
      ];
      module.exports = { PROMPTS, FINAL };
    }
  });

  // content.js
  var require_content = __commonJS({
    "content.js"(exports, module) {
      var { PROMPTS: zinger, FINAL: zingerFinal } = require_prompts_zinger();
      var bluff = [
        { q: "Scotland's national animal is the ____.", a: "unicorn" },
        { q: "A group of flamingos is called a ____.", a: "flamboyance" },
        { q: "The first item ever sold on eBay was a broken ____.", a: "laser pointer" },
        { q: "Wombat poop is shaped like ____.", a: "cubes" },
        { q: "In 1932 Australia's army fought a war against ____ and lost.", a: "emus" },
        { q: "Before video games, Nintendo started out making ____.", a: "playing cards" },
        { q: "The shortest war in history lasted about 38 minutes, between Britain and ____.", a: "Zanzibar" },
        { q: "Honey found in ancient Egyptian tombs was still ____.", a: "edible" },
        { q: "An octopus has ____ hearts.", a: "three" },
        { q: "The dot over a lowercase 'i' is called a ____.", a: "tittle" },
        { q: "Bananas are slightly ____.", a: "radioactive" },
        { q: "In Switzerland it's illegal to own just one ____, because they get lonely.", a: "guinea pig" },
        { q: "Some of the ashes of the man who designed the Pringles can were buried in a ____.", a: "Pringles can" },
        { q: "Cleopatra lived closer in time to the Moon landing than to the building of the ____.", a: "Great Pyramid" },
        { q: "Google's original name was ____.", a: "BackRub" },
        { q: "Mr. Potato Head was the first toy ever advertised on ____.", a: "television" },
        { q: "The world's largest desert is ____.", a: "Antarctica" },
        { q: "The Eiffel Tower grows about 15 cm taller in the ____.", a: "summer" },
        { q: "In the 1830s, ketchup was sold as a ____.", a: "medicine" },
        { q: "On Venus, the Sun rises in the ____.", a: "west" },
        { q: "Peanuts aren't nuts. They're ____.", a: "legumes" },
        { q: "The longest common English word without a, e, i, o or u is ____.", a: "rhythms" },
        { q: "Bubble wrap was originally invented to be ____.", a: "wallpaper" },
        { q: "Before it opened, the Burj Khalifa was going to be called Burj ____.", a: "Dubai" },
        { q: "Kangaroos can't walk ____.", a: "backwards" },
        { q: "When hot water freezes faster than cold water, it's called the ____ effect.", a: "Mpemba" },
        { q: "A sloth can hold its breath longer than a ____.", a: "dolphin" },
        { q: "Lobster was once so cheap in America it was fed to ____.", a: "prisoners" },
        { q: "There are more possible chess games than there are ____ in the observable universe.", a: "atoms" },
        { q: "A blue whale's heart is about the size of a ____.", a: "small car" }
      ];
      var doodle = [
        "A shark at a job interview",
        "Grandma on a skateboard",
        "A sad pizza",
        "The world's tallest sandwich",
        "A camel in a hot tub",
        "A haunted toaster",
        "A cat running for president",
        "A dinosaur at the dentist",
        "A cloud with a hangover",
        "A banana in disguise",
        "An octopus doing homework",
        "A penguin lost in the desert",
        "A very angry cupcake",
        "A robot falling in love",
        "A snowman on vacation",
        "A falcon taking a selfie",
        "A tree that hates autumn",
        "A cactus giving a hug",
        "The moon's day off",
        "A ghost doing laundry",
        "A potato superhero",
        "A fish riding a bicycle",
        "A shy volcano",
        "A burger with abs",
        "A mermaid stuck in traffic",
        "A sneaky broccoli",
        "A sleepy dragon",
        "A cow at a rock concert",
        "A lazy superhero",
        "Breakfast at the bottom of the sea",
        "A dog's first day at the office",
        "An alien buying groceries",
        "A wizard who lost his hat",
        "A spoiled goldfish",
        "An elevator full of bees",
        "A pirate afraid of water",
        "A dancing lamp",
        "A crab with a briefcase",
        "A nervous parachute",
        "A sandcastle with a juice moat"
      ];
      var weapons = [
        "a cursed rubber duck",
        "a deadly baguette",
        "an exploding birthday cake",
        "a poisoned smoothie",
        "a killer umbrella",
        "a booby-trapped sofa",
        "a haunted selfie stick",
        "a razor-sharp frisbee",
        "a vengeful garden gnome",
        "a runaway shopping cart",
        "a suspicious teapot",
        "a spiky pillow",
        "a boomerang that never misses",
        "a banana peel trap",
        "a loaded water balloon",
        "a sinister snow globe",
        "a remote-controlled pigeon",
        "a cursed karaoke microphone",
        "a falling piano",
        "a sneaky stapler",
        "a gigantic slipper",
        "a trained attack hamster",
        "a sharpened carrot",
        "a camel with a grudge",
        "a fake birthday present",
        "a laser-shooting shoe",
        "a wobbly chandelier",
        "a bowling ball on a string"
      ];
      var scenes = [
        "was found face-down in the hotel pool",
        "was discovered behind the vending machine",
        "never made it out of the karaoke room",
        "was found in the buffet line",
        "vanished from the rooftop party",
        "was found tangled in the curtains",
        "was last seen at the dessert table",
        "was found inside the photo booth",
        "was discovered in the walk-in freezer",
        "was found snoring on the dance floor, permanently"
      ];
      var likely = [
        "to become famous",
        "to get lost in their own neighbourhood",
        "to survive a zombie apocalypse",
        "to forget their own birthday",
        "to cry at a cartoon",
        "to adopt ten cats",
        "to win a reality show",
        "to fall asleep at a party",
        "to become a millionaire",
        "to text the wrong person",
        "to eat something off the floor",
        "to start a podcast",
        "to go viral for the wrong reason",
        "to show up two hours late",
        "to cheat at a board game",
        "to move to another country on a whim",
        "to laugh at the worst moment",
        "to become a world leader",
        "to spend all their money on snacks",
        "to get kicked out of a museum",
        "to marry a celebrity",
        "to lose their phone while holding it",
        "to start a dance battle",
        "to become a secret agent",
        "to set off a fire alarm by accident",
        "to argue with a GPS",
        "to keep a houseplant alive for ten years",
        "to win the lottery and lose the ticket",
        "to befriend a wild animal",
        "to climb Everest",
        "to sleep through an earthquake",
        "to write a bestselling book"
      ];
      var split = [
        "You can fly anywhere you want, but ____.",
        "You get one million dirhams, but ____.",
        "You can speak every language, but ____.",
        "You never have to sleep again, but ____.",
        "You can teleport, but ____.",
        "You become the most famous person on Earth, but ____.",
        "You get free food for life, but ____.",
        "You can read minds, but ____.",
        "You get your dream car, but ____.",
        "You can live forever, but ____.",
        "You can talk to animals, but ____.",
        "You never get stuck in traffic again, but ____.",
        "You become a world-class athlete overnight, but ____.",
        "You can pause time, but ____.",
        "You get a private island, but ____.",
        "Your phone battery never dies, but ____.",
        "You can eat anything without gaining weight, but ____.",
        "You can redo any day of your life, but ____.",
        "You can turn invisible whenever you want, but ____.",
        "You win every argument, but ____.",
        "You get unlimited free travel, but ____.",
        "You can breathe underwater, but ____.",
        "You become a genius, but ____.",
        "Every song you sing becomes a hit, but ____.",
        "Your house cleans itself, but ____."
      ];
      var quiz = [
        { q: "Which is the largest planet in our solar system?", o: ["Jupiter", "Saturn", "Neptune", "Earth"] },
        { q: "How many sides does a hexagon have?", o: ["6", "5", "7", "8"] },
        { q: "What is the capital of Australia?", o: ["Canberra", "Sydney", "Melbourne", "Perth"] },
        { q: "What is the chemical symbol for gold?", o: ["Au", "Ag", "Gd", "Go"] },
        { q: "What is the fastest land animal?", o: ["Cheetah", "Lion", "Pronghorn", "Greyhound"] },
        { q: "What is the smallest prime number?", o: ["2", "1", "3", "0"] },
        { q: "Who painted the Mona Lisa?", o: ["Leonardo da Vinci", "Michelangelo", "Raphael", "Vincent van Gogh"] },
        { q: "Which is the longest river in Africa?", o: ["Nile", "Congo", "Niger", "Zambezi"] },
        { q: "How many players does a football (soccer) team have on the pitch?", o: ["11", "10", "9", "12"] },
        { q: "What is the hardest natural substance?", o: ["Diamond", "Quartz", "Granite", "Topaz"] },
        { q: "In what year did humans first land on the Moon?", o: ["1969", "1965", "1972", "1959"] },
        { q: "In which city is the Burj Khalifa?", o: ["Dubai", "Abu Dhabi", "Doha", "Riyadh"] },
        { q: "Which gas do plants absorb from the air?", o: ["Carbon dioxide", "Oxygen", "Nitrogen", "Helium"] },
        { q: "How many continents are there?", o: ["7", "5", "6", "8"] },
        { q: "Which is the largest ocean?", o: ["Pacific", "Atlantic", "Indian", "Arctic"] },
        { q: "What is the currency of Japan?", o: ["Yen", "Won", "Yuan", "Ringgit"] },
        { q: "How many bones are in the adult human body?", o: ["206", "186", "226", "256"] },
        { q: "At what temperature in Fahrenheit does water freeze?", o: ["32\xB0F", "0\xB0F", "100\xB0F", "212\xB0F"] },
        { q: "Which planet is called the Red Planet?", o: ["Mars", "Venus", "Mercury", "Jupiter"] },
        { q: "Which country invented paper?", o: ["China", "Egypt", "Greece", "India"] },
        { q: "Which animal is called the 'ship of the desert'?", o: ["Camel", "Horse", "Ostrich", "Donkey"] },
        { q: "What is the smallest country in the world by area?", o: ["Vatican City", "Monaco", "San Marino", "Liechtenstein"] },
        { q: "Which element has atomic number 1?", o: ["Hydrogen", "Helium", "Oxygen", "Carbon"] },
        { q: "Who wrote 'Romeo and Juliet'?", o: ["William Shakespeare", "Charles Dickens", "Jane Austen", "Homer"] },
        { q: "Which language has the most native speakers?", o: ["Mandarin Chinese", "English", "Spanish", "Hindi"] },
        { q: "Roughly how fast does light travel?", o: ["300,000 km/s", "30,000 km/s", "3,000 km/s", "3,000,000 km/s"] },
        { q: "Which is the largest emirate by area?", o: ["Abu Dhabi", "Dubai", "Sharjah", "Ras Al Khaimah"] },
        { q: "Where is the deepest point in the ocean?", o: ["Mariana Trench", "Puerto Rico Trench", "Java Trench", "Tonga Trench"] },
        { q: "How many minutes are in a day?", o: ["1,440", "1,240", "1,640", "1,400"] },
        { q: "Which vitamin does your skin make from sunlight?", o: ["Vitamin D", "Vitamin C", "Vitamin A", "Vitamin B12"] },
        { q: "Who came up with the theory of relativity?", o: ["Albert Einstein", "Isaac Newton", "Nikola Tesla", "Stephen Hawking"] },
        { q: "What is the main ingredient in hummus?", o: ["Chickpeas", "Lentils", "Fava beans", "Peas"] },
        { q: "Which country hosted the 2022 FIFA World Cup?", o: ["Qatar", "Russia", "Saudi Arabia", "Brazil"] },
        { q: "How many strings does a standard guitar have?", o: ["6", "4", "5", "7"] },
        { q: "What is the largest mammal?", o: ["Blue whale", "African elephant", "Sperm whale", "Giraffe"] },
        { q: "Which planet has the most known moons?", o: ["Saturn", "Jupiter", "Uranus", "Neptune"] },
        { q: "How many hearts does an octopus have?", o: ["3", "1", "2", "8"] },
        { q: "What do bees make?", o: ["Honey", "Silk", "Wax paper", "Pollen tea"] }
      ];
      var dream = [
        "Flumbersnatch",
        "Gribbledorf",
        "Snorkelpaw",
        "Wibbleton",
        "Crumplesnoot",
        "Blorft",
        "Zazzlewump",
        "Quimbly",
        "Fizzlegunk",
        "Plontish",
        "Mubberwock",
        "Snazzerpants",
        "Grumbleflux",
        "Yumbleberry",
        "Drizzlefeather",
        "Kerflonk",
        "Snoozlewhip",
        "Frumple",
        "Glimbercake",
        "Hoozlebat",
        "Bliffington",
        "Wompus",
        "Squibbletoe",
        "Tranglewort",
        "Nuffle",
        "Jibberbang",
        "Pomplenox",
        "Grizzlewink",
        "Splonch",
        "Vorbleglass"
      ];
      var meld = [
        "Name something you find in a fridge",
        "Name a pizza topping",
        "Name a superhero",
        "Name a yellow fruit",
        "Name something people do at the beach",
        "Name a country in Europe",
        "Name an animal with stripes",
        "Name a breakfast food",
        "Name something you pack for a flight",
        "Name a sport played with a ball",
        "Name a colour of the rainbow",
        "Name a farm animal",
        "Name something in a bathroom",
        "Name a dessert",
        "Name a car brand",
        "Name a planet",
        "Name something cold",
        "Name a musical instrument",
        "Name a job with a uniform",
        "Name a social media app",
        "Name a board game",
        "Name a green vegetable",
        "Name a day of the week",
        "Name something you do before bed",
        "Name a famous city",
        "Name something people are scared of",
        "Name a type of shoe",
        "Name a kitchen utensil",
        "Name a sea creature",
        "Name a fast food chain"
      ];
      var botLines = [
        "A suspicious amount of cheese",
        "My uncle's left sock",
        "Three raccoons in a trench coat",
        "Absolutely nothing",
        "Taxes",
        "A very confused pigeon",
        "Glitter. So much glitter.",
        "The moon, but smaller",
        "Grandma's secret recipe",
        "The Wi-Fi password",
        "A tiny trumpet",
        "Regret",
        "Spaghetti",
        "Socks with sandals",
        "A haunted spoon",
        "Pizza",
        "A goat",
        "Banana"
      ];
      module.exports = { zinger, zingerFinal, bluff, doodle, weapons, scenes, likely, split, quiz, dream, meld, botLines };
      module.exports.close = [
        { q: "How tall is the Burj Khalifa, in metres?", a: 828, lo: 0, hi: 2e3 },
        { q: "How many keys are on a standard piano?", a: 88, lo: 0, hi: 200 },
        { q: "In what year was the first iPhone released?", a: 2007, lo: 1980, hi: 2025 },
        { q: "How many countries are in Africa?", a: 54, lo: 0, hi: 100 },
        { q: "How many bones are in the adult human body?", a: 206, lo: 0, hi: 500 },
        { q: "How many emirates make up the UAE?", a: 7, lo: 0, hi: 20 },
        { q: "At sea level, water boils at how many \xB0F?", a: 212, lo: 0, hi: 400 },
        { q: "In what year was the UAE founded?", a: 1971, lo: 1900, hi: 2025 },
        { q: "Roughly what percent of Earth's surface is covered by water?", a: 71, lo: 0, hi: 100 },
        { q: "How many teeth does an adult usually have, wisdom teeth included?", a: 32, lo: 0, hi: 60 },
        { q: "How many squares are on a chessboard?", a: 64, lo: 0, hi: 150 },
        { q: "In what year did the Berlin Wall fall?", a: 1989, lo: 1900, hi: 2025 },
        { q: "How many time zones does Russia have?", a: 11, lo: 0, hi: 24 },
        { q: "How many kilometres long is a marathon, rounded?", a: 42, lo: 0, hi: 100 },
        { q: "How many cards are in a standard deck, without jokers?", a: 52, lo: 0, hi: 100 },
        { q: "How many minutes is a football match, without stoppage time?", a: 90, lo: 0, hi: 180 },
        { q: "How many strings does a violin have?", a: 4, lo: 0, hi: 12 },
        { q: "How many sides does a stop sign have?", a: 8, lo: 0, hi: 12 },
        { q: "In what year did humans first land on the Moon?", a: 1969, lo: 1900, hi: 2025 },
        { q: "How many players does a basketball team have on the court?", a: 5, lo: 0, hi: 15 }
      ];
      module.exports.odd = [
        ["Name something you'd bring to the beach", "Name something you'd bring to a funeral"],
        ["How many hours do you sleep a night?", "How many hours could you survive without your phone?"],
        ["Name a food you love", "Name a food you hate"],
        ["What's the best age to get married?", "What's the best age to retire?"],
        ["Name a famous singer", "Name a famous chef"],
        ["How many cups of coffee is too many in a day?", "How many pets is too many?"],
        ["Name a good place for a first date", "Name a good place to hide from someone"],
        ["Name an animal you'd want as a pet", "Name an animal you'd want to ride"],
        ["What's a good gift for your mum?", "What's a good gift for your worst enemy?"],
        ["Name something sticky", "Name something sweet"],
        ["How much would you pay for a concert ticket, in dirhams?", "How much would you pay for a sandwich, in dirhams?"],
        ["Name a superpower you'd want", "Name a superpower that would be useless"],
        ["Name something you'd find in a kitchen", "Name something you'd find in a garage"],
        ["Name a good excuse for being late", "Name a good excuse to leave a party early"],
        ["Name a sport you'd love to try", "Name a sport you'd hate to try"],
        ["Name a smell you love", "Name a smell that wakes you up"],
        ["Name something people do at a wedding", "Name something people do at the gym"],
        ["How many times a day do you check your phone?", "How many push-ups can you do?"],
        ["Name a movie snack", "Name a road-trip snack"],
        ["Name something cold", "Name something white"]
      ];
      module.exports.acroCats = ["Excuses", "Band names", "Life advice", "Things your grandma says", "Movie titles", "Startup ideas", "Newspaper headlines", "Text messages", "Superhero names", "Restaurant names", "Famous last words", "Wi-Fi names"];
    }
  });

  // games.js
  var require_games = __commonJS({
    "games.js"(exports, module) {
      var C2 = require_content();
      var norm = (s) => String(s ?? "").toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/^(a|an|the) /, "").replace(/\s+/g, " ").trim();
      var stem = (s) => norm(s).replace(/(es|s)$/, "");
      function close2(a, b) {
        a = norm(a);
        b = norm(b);
        if (!a || !b) return false;
        if (a === b || stem(a) === stem(b)) return true;
        return Math.min(a.length, b.length) > 3 && (a.includes(b) || b.includes(a));
      }
      var answersFor = (resp, tid) => Object.fromEntries(Object.entries(resp).filter(([, v]) => v[tid] !== void 0).map(([k, v]) => [k, v[tid]]));
      var votersOf = (votes, key) => Object.keys(votes).filter((v) => votes[v] === key);
      var each = (players, make) => Object.fromEntries(players.map((p) => [p.id, make(p)]).filter(([, t]) => t && t.length));
      async function writeAndVote(g, { prompt, title, sub, label, voteLabel, max = 80, secs = 60, perVote = 200, cueWin = "reveal", vo = null }) {
        const resp = await g.ask({ kind: "title", title, prompt, sub, vo }, each(g.live(), () => [{ id: "w", type: "text", prompt, label, max }]), secs);
        const ans = g.shuffle(Object.entries(answersFor(resp, "w")).map(([key, text]) => ({ key, text })));
        if (ans.length < 2) return g.show({ kind: "title", title: "Not enough answers", sub: "Moving on..." }, 3);
        const votes = answersFor(await g.ask(
          { kind: "vote", prompt, items: ans.map((a) => ({ text: a.text })), sub: voteLabel },
          each(g.live(), (p) => {
            const ch = ans.filter((a) => a.key !== p.id);
            return ch.length ? [{ id: "v", type: "choose", prompt, label: voteLabel, choices: ch }] : null;
          }),
          25
        ), "v");
        const top = Math.max(0, ...ans.map((a) => votersOf(votes, a.key).length));
        const items = ans.map((a) => {
          const vs = votersOf(votes, a.key), pts = vs.length * perVote + (top && vs.length === top ? perVote : 0);
          g.award(a.key, pts);
          return { text: a.text, owner: g.name(a.key), votes: vs.map(g.name), pts, win: top > 0 && vs.length === top };
        }).sort((a, b) => b.votes.length - a.votes.length);
        await g.show({ kind: "reveal", prompt, items, cue: cueWin, meme: top > 0 && items[0].votes.length === Object.keys(votes).length && Object.keys(votes).length > 1 ? "win" : null }, 9);
      }
      async function bluffRound(g, { prompt, image, truth, mult = 1, writers, choosers, artist, writeLabel, writeSub }) {
        const resp = await g.ask(
          { kind: image ? "vote" : "title", prompt, image, items: [], sub: writeSub, idle: "This one is yours. Stay calm." },
          each(writers, () => [{ id: "lie", type: "text", prompt, image, max: 45, label: writeLabel, reject: truth, rejectMsg: "That's the real answer (or too close). Write a lie!" }]),
          50
        );
        const opts = [];
        for (const [pid, text] of Object.entries(answersFor(resp, "lie"))) {
          const same = opts.find((o) => norm(o.text) === norm(text));
          same ? same.owners.push(pid) : opts.push({ text, owners: [pid] });
        }
        opts.push({ text: truth, owners: [], truth: true });
        const list = g.shuffle(opts).map((o, i) => ({ ...o, key: "o" + i }));
        const votes = answersFor(await g.ask(
          { kind: "vote", prompt, image, layout: "list", items: list.map((o) => ({ text: o.text })), sub: "Find the truth on your phone", idle: "Watch them squirm." },
          each(choosers, (p) => [{ id: "v", type: "choose", prompt, image, label: "Which one is real?", choices: list.filter((o) => !o.owners.includes(p.id)).map((o) => ({ key: o.key, text: o.text })) }]),
          25
        ), "v");
        let fooled = 0;
        const items = list.map((o) => {
          const vs = votersOf(votes, o.key);
          if (o.truth) {
            vs.forEach((v) => g.award(v, 500 * mult));
            if (artist) g.award(artist, vs.length * 500 * mult);
            return { text: o.text, tag: "THE TRUTH", votes: vs.map(g.name), pts: vs.length ? 500 * mult : 0, win: true, note: artist ? `${g.name(artist)} drew it` : null };
          }
          fooled += vs.length;
          const pts = vs.length * 250 * mult;
          o.owners.forEach((ow) => g.award(ow, pts));
          return { text: o.text, tag: "LIE", owner: o.owners.map(g.name).join(" & "), votes: vs.map(g.name), pts };
        }).sort((a, b) => (a.win ? 1 : 0) - (b.win ? 1 : 0) || b.votes.length - a.votes.length);
        const found = items.find((x) => x.win)?.votes.length || 0;
        await g.show({ kind: "reveal", prompt, image, layout: "list", items, cue: fooled ? "fooled" : "truth", meme: !found ? "fail" : fooled >= 2 ? "boom" : null }, 10);
      }
      var GAMES2 = {
        zinger: {
          title: "Zinger",
          like: "Quiplash",
          style: "Neo-Brutalism",
          min: 3,
          max: 8,
          blurb: "Two players, one prompt. Funniest answer wins the room.",
          rules: "You get two prompts. Write the funniest answer you can. Your answer goes head to head against another player, and everyone else votes. Win every vote for a ZINGER bonus.",
          async run(g) {
            for (let r = 1; r <= 2; r++) {
              const ps = g.shuffle(g.live());
              const texts = g.pick("zinger", C2.zinger, ps.length);
              const qs = ps.map((p, i) => ({ id: "q" + i, text: texts[i], authors: [p.id, ps[(i + 1) % ps.length].id] }));
              const tasks = {};
              qs.forEach((q) => q.authors.forEach((a) => {
                const l = tasks[a] ??= [];
                l.push({ id: q.id, type: "text", prompt: q.text, max: 80, label: `Prompt ${l.length + 1} of 2` });
              }));
              const resp = await g.ask({ kind: "title", title: r === 1 ? "Phones out!" : "Round 2: double points", sub: `Answer your two prompts. Each vote is worth ${100 * r}.`, vo: r === 2 ? "round2" : null }, tasks, 90);
              for (const q of qs) {
                const ans = q.authors.filter((a) => resp[a]?.[q.id]).map((a) => ({ key: a, text: resp[a][q.id] }));
                if (!ans.length) continue;
                let votes = {};
                if (ans.length === 2) {
                  votes = answersFor(await g.ask(
                    { kind: "vote", prompt: q.text, layout: "duel", items: ans.map((a) => ({ text: a.text })), sub: "Vote for the funnier one", idle: "That's your answer up there. Look innocent." },
                    each(g.live().filter((p) => !q.authors.includes(p.id)), () => [{ id: "v", type: "choose", prompt: q.text, label: "Which is funnier?", choices: ans }]),
                    20
                  ), "v");
                }
                const total = Object.keys(votes).length;
                let banner = null;
                const items = ans.map((a) => {
                  const vs = votersOf(votes, a.key);
                  let pts = vs.length * 100 * r;
                  if (ans.length === 1) pts += 100 * r;
                  else if (total && vs.length === total) {
                    pts += 100 * r;
                    banner = "ZINGER! Clean sweep";
                  }
                  g.award(a.key, pts);
                  return { text: a.text, owner: g.name(a.key), votes: vs.map(g.name), pts, win: total > 0 && vs.length === total, tag: ans.length === 1 ? "Wins by forfeit" : null };
                });
                await g.show({ kind: "reveal", prompt: q.text, layout: ans.length === 2 ? "duel" : null, items, banner, cue: banner ? "zinger" : "reveal", meme: banner ? "boom" : total > 1 && items.some((x) => !x.votes.length) ? "fail" : null }, 7);
              }
              await g.show({ kind: "scores", cue: "points", vo: "scores" }, 7);
            }
            const [prompt] = g.pick("zingerFinal", C2.zingerFinal, 1);
            await writeAndVote(g, { prompt, title: "Final round", sub: "Everyone answers the same prompt. Votes are worth 300.", label: "Final prompt", voteLabel: "Vote for your favourite", perVote: 300, cueWin: "zinger", vo: "final" });
          }
        },
        bluff: {
          title: "Bluff Box",
          like: "Fibbage",
          style: "Y2K",
          min: 3,
          max: 8,
          blurb: "Weird true facts. Write a lie so good your friends pick it.",
          rules: "You will see a strange fact with a missing word. Write a fake answer that sounds real. Then find the truth among everyone's lies. Finding the truth scores, and fooling your friends scores too.",
          async run(g) {
            const facts = g.pick("bluff", C2.bluff, 6);
            for (const [i, f] of facts.entries()) {
              if (i === 3) {
                await g.show({ kind: "scores", cue: "points", vo: "scores" }, 6);
                await g.show({ kind: "title", title: "Round 2", sub: "Everything is worth double now.", vo: "round2" }, 4);
              }
              const live = g.live();
              await bluffRound(g, { prompt: f.q, truth: f.a, mult: i < 3 ? 1 : 2, writers: live, choosers: live, writeLabel: "Write a lie that sounds true", writeSub: "Write a believable lie on your phone" });
            }
          }
        },
        doodle: {
          title: "Doodle Decoy",
          like: "Drawful",
          style: "Scrapbook",
          min: 3,
          max: 8,
          blurb: "Draw a weird prompt. Everyone else invents a fake title.",
          rules: "Everyone secretly gets something strange to draw. Then, for each drawing, write a fake title to fool the others. Finally, find the real title. The artist scores when people find the truth.",
          async run(g) {
            const rounds = g.live().length <= 4 ? 2 : 1;
            for (let r = 1; r <= rounds; r++) {
              const ps = g.live();
              const prompts = g.pick("doodle", C2.doodle, ps.length);
              const resp = await g.ask(
                { kind: "title", title: r === 1 ? "Draw your secret prompt" : "Round 2: draw again", sub: "Check your phone. Don't let anyone see it!", vo: "draw" },
                each(ps, (p) => [{ id: "d", type: "draw", prompt: prompts[ps.indexOf(p)], label: "Draw this. No words or letters!" }]),
                80
              );
              const drawings = g.shuffle(ps.filter((p) => resp[p.id]?.d).map((p) => ({ pid: p.id, img: resp[p.id].d, truth: prompts[ps.indexOf(p)] })));
              for (const d of drawings) {
                const others = g.live().filter((p) => p.id !== d.pid);
                await bluffRound(g, { prompt: "What is this drawing?", image: d.img, truth: d.truth, artist: d.pid, writers: others, choosers: others, writeLabel: "Write a fake title", writeSub: "Write a title that will fool everyone" });
              }
              await g.show({ kind: "scores", cue: "points", vo: "scores" }, 6);
            }
          }
        },
        sketchy: {
          title: "Sketchy Suspects",
          like: "Weapons Drawn",
          style: "Cybercore",
          min: 3,
          max: 8,
          blurb: "Draw the murder weapon, hide your secret letter, dodge the detectives.",
          rules: "You get a secret signature letter from your name. Draw your weapons and hide that letter somewhere inside each drawing. Then crimes happen. Study each weapon and accuse who drew it. Catch culprits to score, or escape to score.",
          async run(g) {
            const ps = g.live();
            const letter = {};
            ps.forEach((p) => {
              const ls = [...p.name.toUpperCase().replace(/[^A-Z]/g, "")];
              letter[p.id] = ls.length ? ls[Math.floor(Math.random() * ls.length)] : "X";
            });
            const per = ps.length <= 4 ? 2 : 1;
            const weapons = g.pick("weapons", C2.weapons, ps.length * per);
            const jobs = [];
            ps.forEach((p, i) => {
              for (let j = 0; j < per; j++) jobs.push({ pid: p.id, tid: "w" + j, weapon: weapons[i * per + j] });
            });
            const tasks = {};
            jobs.forEach((j, n) => (tasks[j.pid] ??= []).push({ id: j.tid, type: "draw", prompt: `Draw ${j.weapon}`, label: `Hide your letter "${letter[j.pid]}" in this drawing${per > 1 ? ` (weapon ${j.tid === "w0" ? 1 : 2} of 2)` : ""}`, letter: letter[j.pid] }));
            const resp = await g.ask({ kind: "title", title: "Arm yourselves", sub: "Draw your weapons on your phone. Each one must secretly contain your signature letter.", vo: "draw" }, tasks, 110);
            const cases = g.shuffle(jobs.filter((j) => resp[j.pid]?.[j.tid])).slice(0, 8);
            for (const [i, c] of cases.entries()) {
              const victims = ps.filter((p) => p.id !== c.pid);
              const victim = victims[Math.floor(Math.random() * victims.length)];
              const scene = C2.scenes[Math.floor(Math.random() * C2.scenes.length)];
              const img = resp[c.pid][c.tid];
              const prompt = `${victim.name} ${scene}. The weapon: ${c.weapon}.`;
              const votes = answersFor(await g.ask(
                { kind: "vote", title: `Case file #${i + 1}`, prompt, image: img, items: [], sub: "Who drew this weapon? Hunt for the hidden letter.", idle: "You did this. Act natural.", cue: "case" },
                each(g.live().filter((p) => p.id !== c.pid), (p) => [{ id: "g", type: "choose", prompt: "Who drew this weapon?", image: img, label: "Find the hidden letter. Accuse someone.", choices: ps.filter((x) => x.id !== p.id).map((x) => ({ key: x.id, text: x.name })) }]),
                35
              ), "g");
              const right = votersOf(votes, c.pid), wrong = Object.keys(votes).length - right.length;
              right.forEach((v) => g.award(v, 300));
              g.award(c.pid, wrong * 150);
              const accused = [...new Set(Object.values(votes))];
              if (!accused.includes(c.pid)) accused.push(c.pid);
              const items = accused.map((k) => ({ text: g.name(k), tag: k === c.pid ? `GUILTY \xB7 letter ${letter[c.pid]}` : "Innocent", votes: votersOf(votes, k).map(g.name), win: k === c.pid, pts: k === c.pid ? wrong * 150 : 0 })).sort((a, b) => (b.win ? 1 : 0) - (a.win ? 1 : 0));
              await g.show({ kind: "reveal", title: `Case file #${i + 1}`, prompt, image: img, layout: "list", items, banner: right.length ? `${right.length} detective${right.length > 1 ? "s" : ""} cracked it` : "The culprit got away!", cue: right.length ? "caught" : "fooled", meme: !right.length ? "fail" : !wrong && right.length > 1 ? "boom" : null }, 8);
              if (i === 3 && cases.length > 5) await g.show({ kind: "scores", cue: "points", vo: "scores" }, 6);
            }
          }
        },
        likely: {
          title: "Most Likely",
          like: "Who's most likely to...",
          style: "Claymorphism",
          min: 3,
          max: 10,
          blurb: "Vote on which friend is most likely to... and match the crowd.",
          rules: "A question appears: who is most likely to do something? Vote for any player, even yourself. You score if you vote with the majority, and the winner of each question gets a little crown bonus.",
          async run(g) {
            const qs = g.pick("likely", C2.likely, 8);
            for (const [i, q] of qs.entries()) {
              const ps = g.live();
              const prompt = `Who is most likely ${q}?`;
              const votes = answersFor(await g.ask(
                { kind: "title", title: prompt, big: true, sub: "Vote on your phone. Match the majority to score." },
                each(ps, () => [{ id: "v", type: "choose", prompt, label: "Yourself counts too", choices: ps.map((x) => ({ key: x.id, text: x.name })) }]),
                20
              ), "v");
              const counts = {};
              Object.values(votes).forEach((k) => counts[k] = (counts[k] || 0) + 1);
              const top = Math.max(0, ...Object.values(counts));
              const winners = Object.keys(counts).filter((k) => counts[k] === top);
              Object.keys(votes).forEach((v) => winners.includes(votes[v]) && g.award(v, 200));
              winners.forEach((w) => g.award(w, 100));
              const items = Object.keys(counts).map((k) => ({ text: g.name(k), votes: votersOf(votes, k).map(g.name), win: winners.includes(k), pts: winners.includes(k) ? 100 : 0 })).sort((a, b) => b.votes.length - a.votes.length);
              await g.show({ kind: "reveal", prompt, items, banner: winners.length ? `${winners.map(g.name).join(" & ")}, it's you!` : "Nobody voted?!", cue: "drumroll", meme: winners.length === 1 && top === Object.keys(votes).length && top > 2 ? "boom" : null }, 7);
              if (i === 3) await g.show({ kind: "scores", cue: "points", vo: "scores" }, 6);
            }
          }
        },
        split: {
          title: "Split Decision",
          like: "Split the Room",
          style: "Synthwave",
          min: 3,
          max: 8,
          blurb: "Finish a dilemma so the room splits exactly in half.",
          rules: 'You get a "would you take it?" scenario with a blank. Fill it so that exactly half the room says yes and half says no. The closer to a perfect split, the more points you get.',
          async run(g) {
            for (let r = 1; r <= 2; r++) {
              const ps = g.live();
              const ts = g.pick("split", C2.split, ps.length);
              const resp = await g.ask(
                { kind: "title", title: r === 1 ? "Split the room" : "Round 2: double points", sub: "Finish your scenario on your phone. Aim for a perfect 50/50.", vo: r === 2 ? "round2" : null },
                each(ps, (p) => [{ id: "s", type: "text", prompt: ts[ps.indexOf(p)], label: "Make it a tough call", max: 70 }]),
                75
              );
              for (const [i, p] of ps.entries()) {
                const fill = resp[p.id]?.s;
                if (!fill) continue;
                const full = ts[i].replace("____", fill);
                const votes = answersFor(await g.ask(
                  { kind: "title", title: full, big: true, sub: "Would you take the deal? Vote on your phone.", idle: "Your scenario. Fingers crossed for a split." },
                  each(g.live().filter((x) => x.id !== p.id), () => [{ id: "v", type: "choose", prompt: full, label: "Would you take it?", choices: [{ key: "y", text: "Yes, deal!" }, { key: "n", text: "No way" }] }]),
                  20
                ), "v");
                const yes = votersOf(votes, "y").length, no = votersOf(votes, "n").length, tot = yes + no;
                const pts = tot ? Math.round(1e3 * r * (1 - Math.abs(yes - no) / tot) / 50) * 50 : 0;
                g.award(p.id, pts);
                const perfect = tot > 1 && yes === no;
                await g.show({ kind: "reveal", prompt: full, items: [{ text: `${yes} yes \xB7 ${no} no`, owner: p.name, pts, bar: { yes, no }, votes: [], win: perfect }], banner: perfect ? "Perfect split!" : null, cue: perfect ? "split" : "reveal", meme: perfect ? "win" : tot > 1 && !pts ? "fail" : null }, 6);
              }
              await g.show({ kind: "scores", cue: "points", vo: "scores" }, 6);
            }
          }
        },
        quiz: {
          title: "Quiz Quest",
          like: "Trivia showdown",
          style: "Pixel Art",
          min: 1,
          max: 10,
          blurb: "Ten fast trivia questions. Speed counts.",
          rules: "Ten questions, four answers each. Pick the right one on your phone. Right answers score 500, plus up to 500 more for answering fast.",
          async run(g) {
            const qs = g.pick("quiz", C2.quiz, 10);
            for (const [i, q] of qs.entries()) {
              const opts = g.shuffle(q.o.map((t, k) => ({ key: "k" + k, text: t, right: k === 0 })));
              const resp = await g.ask(
                { kind: "vote", title: `Question ${i + 1} of ${qs.length}`, prompt: q.q, layout: "list", items: opts.map((o) => ({ text: o.text })), sub: "Faster answers score more" },
                each(g.live(), () => [{ id: "a", type: "choose", prompt: q.q, label: `Question ${i + 1}`, choices: opts.map((o) => ({ key: o.key, text: o.text })) }]),
                20
              );
              const votes = answersFor(resp, "a"), times = g.times;
              const right = opts.find((o) => o.right);
              const items = opts.map((o) => {
                const vs = votersOf(votes, o.key);
                if (o.right) vs.forEach((v) => g.award(v, 500 + Math.round(500 * Math.max(0, 1 - (times[v]?.a ?? 1)))));
                return { text: o.text, votes: vs.map(g.name), win: o.right, tag: o.right ? "CORRECT" : null };
              });
              await g.show({ kind: "reveal", title: `Question ${i + 1} of ${qs.length}`, prompt: q.q, layout: "list", items, cue: votersOf(votes, right.key).length ? "correct" : "wrong", meme: !votersOf(votes, right.key).length && Object.keys(votes).length ? "fail" : null }, 5);
              if (i === 4) await g.show({ kind: "scores", cue: "points", vo: "scores" }, 6);
            }
          }
        },
        dream: {
          title: "Dream Dictionary",
          like: "Dictionarium",
          style: "Surrealism",
          min: 3,
          max: 8,
          blurb: "Define words that don't exist. Best definition wins.",
          rules: "A made-up word floats in from a dream. Write what it means. Then vote for the best definition. In the last round, use a word in a sentence.",
          async run(g) {
            const words = g.pick("dream", C2.dream, 3);
            for (const [i, w] of words.entries()) {
              const last = i === words.length - 1;
              await writeAndVote(g, {
                prompt: last ? `Use "${w}" in a sentence.` : `${w} (noun or verb, you decide)`,
                title: last ? "Final dream" : `Word ${i + 1}`,
                sub: last ? "Write a sentence that uses the word." : "Write a definition for this word.",
                label: last ? "Your sentence" : "Your definition",
                voteLabel: "Vote for the best one",
                max: 90,
                perVote: 200 * (last ? 2 : 1),
                vo: last ? "final" : null
              });
              if (!last) await g.show({ kind: "scores", cue: "points", vo: "scores" }, 5);
            }
          }
        },
        meld: {
          title: "Mind Meld",
          like: "Herd Mentality",
          style: "Glassmorphism",
          min: 3,
          max: 10,
          blurb: "Answer like everyone else. Matching minds score.",
          rules: `A question like "Name a pizza topping" appears. Don't be original. Try to give the same answer as everyone else. You score 100 points for every player who matched you.`,
          async run(g) {
            const qs = g.pick("meld", C2.meld, 8);
            for (const [i, q] of qs.entries()) {
              const resp = await g.ask(
                { kind: "title", title: q, big: true, sub: "Think like the herd. Type the answer everyone else will." },
                each(g.live(), () => [{ id: "m", type: "text", prompt: q, label: "One or two words", max: 30 }]),
                25
              );
              const groups = [];
              for (const [pid, text] of Object.entries(answersFor(resp, "m"))) {
                const grp = groups.find((x) => close2(x.text, text) && (norm(x.text) === norm(text) || stem(x.text) === stem(text)));
                grp ? grp.who.push(pid) : groups.push({ text, who: [pid] });
              }
              groups.sort((a, b) => b.who.length - a.who.length);
              groups.forEach((x) => x.who.forEach((p) => g.award(p, (x.who.length - 1) * 100)));
              const all = groups.length === 1 && groups[0].who.length > 1;
              await g.show({ kind: "reveal", prompt: q, items: groups.map((x) => ({ text: x.text, votes: x.who.map(g.name), pts: (x.who.length - 1) * 100, win: x.who.length > 1 && x === groups[0] })), banner: all ? "MIND MELD! Everyone matched" : null, cue: groups[0]?.who.length > 1 ? "match" : "reveal", meme: all ? "win" : groups.length > 2 && groups.every((x) => x.who.length === 1) ? "fail" : null }, 7);
              if (i === 3) await g.show({ kind: "scores", cue: "points", vo: "scores" }, 6);
            }
          }
        },
        close: {
          title: "Close Call",
          like: "Guess the number",
          style: "Neumorphism",
          min: 2,
          max: 10,
          blurb: "Guess the number. Closest guess takes the points.",
          rules: "A question with a number answer appears, like how tall the Burj Khalifa is. Slide or type your best guess on your phone. The closest guess scores the most, and a perfect guess gets a bonus.",
          async run(g) {
            const qs = g.pick("close", C2.close, 7);
            for (const [i, q] of qs.entries()) {
              const resp = await g.ask(
                { kind: "title", title: `Question ${i + 1} of ${qs.length}`, prompt: q.q, sub: "Enter your guess on your phone" },
                each(g.live(), () => [{ id: "n", type: "number", prompt: q.q, label: "Your best guess", lo: q.lo, hi: q.hi }]),
                30
              );
              const guesses = Object.entries(answersFor(resp, "n")).map(([pid, v]) => ({ pid, v, d: Math.abs(v - q.a) })).sort((a, b) => a.d - b.d);
              const prize = [1e3, 600, 400, 200, 100];
              let place = -1, lastD = null;
              const items = guesses.map((x, k) => {
                if (x.d !== lastD) {
                  place = k;
                  lastD = x.d;
                }
                const pts = (prize[place] ?? 50) + (x.d === 0 ? 500 : 0);
                g.award(x.pid, pts);
                return { text: x.v.toLocaleString(), owner: g.name(x.pid), pts, tag: x.d === 0 ? "BULLSEYE" : `off by ${x.d.toLocaleString()}`, win: place === 0 };
              });
              await g.show({ kind: "reveal", title: `The answer is ${q.a.toLocaleString()}`, prompt: q.q, layout: "list", items, banner: guesses[0]?.d === 0 ? "BULLSEYE!" : null, cue: "reveal", meme: guesses[0]?.d === 0 ? "win" : null }, 7);
              if (i === 3) await g.show({ kind: "scores", cue: "points", vo: "scores" }, 6);
            }
          }
        },
        odd: {
          title: "Odd One Out",
          like: "Spot the impostor",
          style: "Pop Art",
          min: 3,
          max: 10,
          blurb: "One player got a different question. Find them.",
          rules: "Everyone answers the same question, except one secret Odd One who gets a different one. All the answers go up on the TV. Talk it out, then vote for who you think is the Odd One. Blend in if it is you!",
          async run(g) {
            const rounds = Math.min(4, Math.max(3, g.live().length));
            const pairs = g.pick("odd", C2.odd, rounds);
            for (const [i, [crew, oddQ]] of pairs.entries()) {
              const ps = g.live();
              const odd = ps[Math.floor(Math.random() * ps.length)];
              const resp = await g.ask(
                { kind: "title", title: `Round ${i + 1} of ${rounds}`, sub: "Answer the question on your phone. One of you got a different one...", vo: i === 0 ? null : "oddround" },
                each(ps, (p) => [{ id: "a", type: "text", prompt: p.id === odd.id ? oddQ : crew, label: "Answer it, and blend in", max: 40 }]),
                40
              );
              const ans = answersFor(resp, "a");
              const shown = ps.filter((p) => ans[p.id]).map((p) => ({ text: ans[p.id], owner: p.name }));
              const votes = answersFor(await g.ask(
                { kind: "vote", title: "Everyone got this question...", prompt: crew, items: shown, sub: "Who is the Odd One? Talk it out, then vote on your phone.", idle: "" },
                each(ps, (p) => [{ id: "v", type: "choose", prompt: "Who is the Odd One?", label: p.id === odd.id ? "Psst, it's you. Vote for someone else!" : "Pick the impostor", choices: ps.filter((x) => x.id !== p.id).map((x) => ({ key: x.id, text: x.name + (ans[x.id] ? ` \xB7 "${ans[x.id]}"` : "") })) }]),
                45
              ), "v");
              const counts = {};
              Object.values(votes).forEach((k) => counts[k] = (counts[k] || 0) + 1);
              const top = Math.max(0, ...Object.values(counts));
              const caught = (counts[odd.id] || 0) === top && top > 0 && Object.values(counts).filter((c) => c === top).length === 1;
              votersOf(votes, odd.id).forEach((v) => g.award(v, 300));
              if (!caught) g.award(odd.id, 800);
              const items = ps.filter((p) => counts[p.id] || p.id === odd.id).map((p) => ({ text: p.name, tag: p.id === odd.id ? "THE ODD ONE" : "Innocent", votes: votersOf(votes, p.id).map(g.name), win: p.id === odd.id, pts: p.id === odd.id && !caught ? 800 : 0, note: p.id === odd.id ? `Their question: ${oddQ}` : null })).sort((a, b) => (b.win ? 1 : 0) - (a.win ? 1 : 0));
              await g.show({ kind: "reveal", prompt: `${odd.name} was the Odd One!`, items, layout: "list", banner: caught ? "CAUGHT!" : "THEY GOT AWAY!", cue: caught ? "caught" : "fooled", meme: caught ? "boom" : "fail" }, 9);
            }
          }
        },
        acro: {
          title: "Acro Dash",
          like: "Acrophobia",
          style: "70s Groovy",
          min: 3,
          max: 8,
          blurb: "Random letters. Turn them into the funniest phrase.",
          rules: "You get a few random letters, like B.T.W., and a category. Write a phrase where each word starts with those letters, in order. Then everyone votes for the best one.",
          async run(g) {
            const L = "ABCDEFGHILMNOPRSTW";
            const cats = g.pick("acro", C2.acroCats, 3);
            for (const [i, n] of [3, 4, 5].entries()) {
              const letters = Array.from({ length: n }, () => L[Math.floor(Math.random() * L.length)]).join(".") + ".";
              await writeAndVote(g, {
                prompt: `${letters}  \xB7  ${cats[i]}`,
                title: `Round ${i + 1}: ${n} letters`,
                sub: `Each word must start with ${letters}`,
                label: `${cats[i]}: one word per letter`,
                voteLabel: "Vote for the best one",
                max: 80,
                perVote: 200 * (i + 1),
                secs: 70
              });
              if (i < 2) await g.show({ kind: "scores", cue: "points", vo: "scores" }, 5);
            }
          }
        }
      };
      module.exports = { GAMES: GAMES2, close: close2, norm };
    }
  });

  // server.js
  var express = require_express();
  var http = require_http();
  var path = require_path();
  var fs = require_fs();
  var crypto2 = require_crypto();
  var { Server } = require_socketio();
  var QRCode = require_browser();
  var { GAMES, close } = require_games();
  var C = require_content();
  var app = express();
  var server = http.createServer(app);
  var io = new Server(server, { maxHttpBufferSize: 2e6 });
  var PUB = path.join(__dirname, "public");
  app.use(express.static(PUB));
  app.get("/health", (_, res) => res.send("ok"));
  app.get("/api/audio", (_, res) => {
    const out = [], dir = path.join(PUB, "audio");
    const walk = (d) => {
      try {
        for (const f of fs.readdirSync(d, { withFileTypes: true })) f.isDirectory() ? walk(path.join(d, f.name)) : /\.(mp3|wav|ogg|m4a)$/i.test(f.name) && out.push(path.relative(dir, path.join(d, f.name)).split(path.sep).join("/"));
      } catch {
      }
    };
    walk(dir);
    res.json(out);
  });
  var PORT = process.env.PORT || 3e3;
  var SPEED = Number(process.env.PARTY_SPEED || 1);
  var ms = (s) => Math.round(s * 1e3 / SPEED);
  var MAX_ROOM = 10;
  var CANCEL = Symbol("cancel");
  var rooms = /* @__PURE__ */ new Map();
  var LETTERS = "BCDFGHJKLMNPQRSTVWXZ";
  var COLORS = ["#ff3d7f", "#f5e663", "#4dd6c1", "#ff8a3d", "#8ec5ff", "#b6f06b", "#c9a7ff", "#ffffff", "#ff6b6b", "#6bffb8"];
  var BOT_NAMES = ["Bot Bob", "Bot Rita", "Bot Zed", "Bot Mo", "Bot Lulu", "Bot Kiki", "Bot Sam"];
  var GAME_LIST = Object.entries(GAMES).map(([id, x]) => ({ id, title: x.title, like: x.like, style: x.style, blurb: x.blurb, rules: x.rules, min: x.min, max: x.max }));
  var clean = (s, n) => String(s ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);
  var shuffle = (a) => {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) {
      const j = crypto2.randomInt(i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  var newCode = () => {
    let c;
    do
      c = Array.from({ length: 4 }, () => LETTERS[crypto2.randomInt(LETTERS.length)]).join("");
    while (rooms.has(c));
    return c;
  };
  var pub = (p) => ({ id: p.id, name: p.name, color: p.color, avatar: p.avatar ?? null, score: p.score, connected: p.connected, bot: !!p.bot });
  function originOf(socket) {
    if (process.env.PUBLIC_URL) return process.env.PUBLIC_URL.replace(/\/$/, "");
    const h = socket.handshake.headers;
    const proto = (h["x-forwarded-proto"] || "").split(",")[0] || (socket.handshake.secure ? "https" : "http");
    return `${proto}://${h["x-forwarded-host"] || h.host}`;
  }
  function step(room, screen, tasks, secs) {
    return new Promise((resolve) => {
      clearTimeout(room.timer);
      const dur = secs ? ms(secs) : 0;
      const st = { id: ++room.seq, screen, tasks: tasks || {}, resp: {}, times: {}, start: Date.now(), dur, deadline: dur ? Date.now() + dur : 0, over: false };
      st.finish = () => {
        if (st.over) return;
        st.over = true;
        clearTimeout(room.timer);
        resolve(st);
      };
      room.cur = st;
      if (dur) room.timer = setTimeout(st.finish, dur);
      sync(room);
      runBots(room, st);
    });
  }
  function checkDone(room) {
    const st = room.cur;
    if (!st || st.over || !Object.keys(st.tasks).length) return;
    const need = room.players.filter((p) => p.connected && st.tasks[p.id]?.length);
    if (need.length && need.every((p) => st.tasks[p.id].every((t) => st.resp[p.id]?.[t.id] !== void 0))) setTimeout(st.finish, 700);
  }
  function record(room, st, p, t, v) {
    (st.resp[p.id] ??= {})[t.id] = v;
    (st.times[p.id] ??= {})[t.id] = (Date.now() - st.start) / (st.dur || 1);
    sync(room);
    checkDone(room);
  }
  function ctx(room, tok) {
    const check = () => {
      if (room.token !== tok) throw CANCEL;
    };
    const g = {
      times: {},
      live: () => room.players.filter((p) => p.connected),
      name: (id) => room.players.find((p) => p.id === id)?.name || "Someone",
      award: (id, pts) => {
        const p = room.players.find((x) => x.id === id);
        if (p && pts) p.score += pts;
      },
      shuffle,
      pick(key, list, n) {
        const used = room.used[key] ??= /* @__PURE__ */ new Set();
        let idx = list.map((_, i) => i).filter((i) => !used.has(i));
        if (idx.length < n) {
          used.clear();
          idx = list.map((_, i) => i);
        }
        const out = shuffle(idx).slice(0, n);
        out.forEach((i) => used.add(i));
        return out.map((i) => list[i]);
      },
      async ask(screen, tasks, secs) {
        check();
        const st = await step(room, { ...screen, asking: true }, tasks, secs);
        check();
        g.times = st.times;
        return st.resp;
      },
      async show(screen, secs) {
        check();
        if (screen.kind === "scores") {
          const r = [...room.players].sort((a, b) => b.score - a.score);
          if (r.length > 1 && r[0].score >= 1e3 && r[0].score >= 2 * Math.max(1, r[1].score)) screen = { ...screen, meme: "win", long: true, leader: r[0].name };
        }
        await step(room, screen, {}, secs);
        check();
      }
    };
    return g;
  }
  async function runGame(room) {
    cancel(room);
    const tok = room.token;
    const game = GAMES[room.game];
    room.players = room.players.filter((p) => p.connected);
    room.players.forEach((p) => p.score = 0);
    room.phase = "play";
    const g = ctx(room, tok);
    try {
      await g.show({ kind: "intro", idle: "Eyes on the TV! The host is explaining how to play." }, 70);
      await game.run(g);
      if (room.token !== tok) return;
      room.phase = "end";
      clearTimeout(room.timer);
      const ranked = [...room.players].sort((a, b) => b.score - a.score), last = ranked[ranked.length - 1];
      room.cur = { id: ++room.seq, screen: { kind: "end", cue: "winner", vo: "winner", loser: ranked.length > 1 && last.score < ranked[0].score ? last.name : null }, tasks: {}, resp: {}, over: true, deadline: 0 };
      sync(room);
    } catch (e) {
      if (e === CANCEL) return;
      console.error(e);
      room.phase = "lobby";
      room.cur = null;
      sync(room);
    }
  }
  function cancel(room) {
    room.token++;
    clearTimeout(room.timer);
    const c = room.cur;
    room.cur = null;
    if (c && !c.over) c.finish();
  }
  function botDrawing() {
    const col = ["#111", "#e63946", "#1d3557", "#2a9d8f", "#f4a261"];
    let paths = "";
    for (let i = 0; i < 4 + Math.random() * 4; i++) {
      let d = `M${40 + Math.random() * 220} ${40 + Math.random() * 220}`;
      for (let k = 0; k < 6; k++) d += ` Q${Math.random() * 300} ${Math.random() * 300} ${Math.random() * 300} ${Math.random() * 300}`;
      paths += `<path d="${d}" fill="none" stroke="${col[i % col.length]}" stroke-width="${4 + Math.random() * 6}" stroke-linecap="round"/>`;
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="#fff"/>${paths}</svg>`;
    return "data:image/svg+xml;base64," + Buffer.from(svg).toString("base64");
  }
  function botAnswer(t) {
    if (t.type === "choose") return t.choices[crypto2.randomInt(t.choices.length)].key;
    if (t.type === "draw") return botDrawing();
    if (t.type === "number") return Math.round(t.lo + Math.random() * (t.hi - t.lo));
    let s = C.botLines[crypto2.randomInt(C.botLines.length)];
    if (t.reject && close(s, t.reject)) s = "Probably a goat";
    return s.slice(0, t.max || 80);
  }
  function runBots(room, st) {
    for (const p of room.players.filter((x) => x.bot)) {
      (st.tasks[p.id] || []).forEach((t, i) => setTimeout(() => {
        if (st.over || room.cur !== st || st.resp[p.id]?.[t.id] !== void 0) return;
        record(room, st, p, t, botAnswer(t));
      }, ms(1.5 + Math.random() * 5 + i * 2)));
    }
  }
  function hostView(room) {
    const st = room.cur, asking = !!(st && !st.over && Object.keys(st.tasks).length);
    return {
      role: "host",
      code: room.code,
      joinUrl: room.joinUrl,
      qr: room.qr,
      phase: room.phase,
      game: room.game,
      games: GAME_LIST,
      step: st?.id || 0,
      left: st?.deadline ? Math.max(0, st.deadline - Date.now()) : 0,
      asking,
      screen: st?.screen || null,
      players: room.players.map((p) => ({ ...pub(p), done: asking && st.tasks[p.id]?.length ? st.tasks[p.id].every((t) => st.resp[p.id]?.[t.id] !== void 0) : null }))
    };
  }
  function playerView(room, p) {
    const st = room.cur;
    let task;
    if (room.phase === "menu") task = { type: "wait", msg: "The host is picking a game..." };
    else if (room.phase === "lobby") task = { type: "lobby", players: room.players.map(pub), min: GAMES[room.game].min };
    else if (room.phase === "end") {
      const r = [...room.players].sort((a, b) => b.score - a.score);
      task = { type: "end", rank: r.findIndex((x) => x.id === p.id) + 1, of: r.length };
    } else {
      const ts = st && !st.over ? st.tasks[p.id] : null;
      const next = ts?.find((t) => st.resp[p.id]?.[t.id] === void 0);
      if (next) {
        const { reject, rejectMsg, ...rest } = next;
        task = rest;
      } else if (ts?.length) task = { type: "wait", msg: "Locked in! Eyes on the big screen." };
      else task = { type: "wait", msg: st?.screen?.idle || "Eyes on the big screen!" };
    }
    const people = room.players.filter((x) => x.id !== p.id).map((x) => ({ id: x.id, name: x.name, avatar: x.avatar ?? null }));
    return { role: "player", code: room.code, phase: room.phase, game: room.game, me: pub(p), hostHere: !!room.host, task, step: st?.id || 0, people };
  }
  function sync(room) {
    if (room.host) io.to(room.host).emit("state", hostView(room));
    for (const p of room.players) {
      if (!p.socket) continue;
      const v = playerView(room, p), key = JSON.stringify(v);
      const left = room.cur?.deadline ? Math.max(0, room.cur.deadline - Date.now()) : 0;
      if (key === p.last && Math.abs(left - (p.lastLeft || 0)) < 3e3) continue;
      p.last = key;
      p.lastLeft = left;
      io.to(p.socket).emit("state", { ...v, left });
    }
  }
  io.on("connection", (socket) => {
    let room = null, player = null, isHost = false;
    const host = (fn) => (...a) => {
      if (isHost && room && room.host === socket.id) fn(...a);
    };
    socket.on("host:create", async (_, cb) => {
      const code = newCode(), joinUrl = `${originOf(socket)}/?r=${code}`;
      room = { code, key: crypto2.randomUUID(), host: socket.id, joinUrl, players: [], phase: "menu", game: null, used: {}, cur: null, seq: 0, token: 0 };
      room.qr = await QRCode.toDataURL(joinUrl, { margin: 1, width: 480 });
      rooms.set(code, room);
      isHost = true;
      cb?.({ code, key: room.key });
      sync(room);
    });
    socket.on("host:resume", ({ code, key } = {}, cb) => {
      const r = rooms.get(String(code || "").toUpperCase());
      if (!r || r.key !== key) return cb?.({ ok: false });
      room = r;
      isHost = true;
      room.host = socket.id;
      clearTimeout(room.reaper);
      cb?.({ ok: true });
      sync(room);
    });
    socket.on("host:pick", host((id) => {
      if (!GAMES[id]) return;
      cancel(room);
      room.game = id;
      room.phase = "lobby";
      sync(room);
    }));
    socket.on("host:menu", host(() => {
      cancel(room);
      room.phase = "menu";
      room.game = null;
      sync(room);
    }));
    socket.on("host:start", host(() => {
      if (!room.game || room.phase !== "lobby" && room.phase !== "end") return;
      if (room.players.filter((p) => p.connected).length < GAMES[room.game].min) return;
      runGame(room);
    }));
    socket.on("host:skip", host(() => room.cur && !room.cur.over && room.cur.finish()));
    socket.on("host:bot", host(() => {
      if (room.phase === "play" || room.players.length >= MAX_ROOM) return;
      const name = BOT_NAMES.find((n) => !room.players.some((p) => p.name === n));
      if (!name) return;
      const used = room.players.map((x) => x.color);
      room.players.push({ id: "bot-" + crypto2.randomUUID(), name, bot: true, connected: true, score: 0, avatar: crypto2.randomInt(12), color: COLORS.find((c) => !used.includes(c)) || "#fff" });
      sync(room);
    }));
    socket.on("host:kick", host((pid) => {
      const p = room.players.find((x) => x.id === pid);
      if (!p) return;
      room.players = room.players.filter((x) => x !== p);
      if (p.socket) io.to(p.socket).emit("kicked", "The host removed you.");
      sync(room);
      checkDone(room);
    }));
    socket.on("player:join", ({ code, name, pid, avatar } = {}, cb) => {
      const r = rooms.get(clean(code, 4).toUpperCase());
      if (!r) return cb?.({ ok: false, error: "No game with that code. Check the big screen." });
      pid = clean(pid, 64) || crypto2.randomUUID();
      if (pid.startsWith("bot-")) pid = crypto2.randomUUID();
      let p = r.players.find((x) => x.id === pid);
      if (!p) {
        name = clean(name, 12);
        if (!name) return cb?.({ ok: false, error: "Pick a name first." });
        if (r.players.length >= MAX_ROOM) return cb?.({ ok: false, error: `Room is full (${MAX_ROOM} max).` });
        if (r.players.some((x) => x.name.toLowerCase() === name.toLowerCase())) return cb?.({ ok: false, error: "Someone already took that name." });
        const used = r.players.map((x) => x.color);
        p = { id: pid, name, score: 0, color: COLORS.find((c) => !used.includes(c)) || "#fff" };
        if (Number.isInteger(avatar) && avatar >= 0 && avatar < 12) p.avatar = avatar;
        r.players.push(p);
      }
      if (p.socket && p.socket !== socket.id) io.to(p.socket).emit("kicked", "Opened on another device.");
      p.socket = socket.id;
      p.connected = true;
      p.last = null;
      room = r;
      player = p;
      cb?.({ ok: true, pid, code: r.code });
      sync(r);
    });
    socket.on("player:input", ({ id, value } = {}, cb) => {
      const st = room?.cur;
      if (!player || !st || st.over) return cb?.({ ok: false });
      const t = st.tasks[player.id]?.find((x) => x.id === id);
      if (!t || st.resp[player.id]?.[id] !== void 0) return cb?.({ ok: false });
      let v = value;
      if (t.type === "text") {
        v = clean(value, t.max || 80);
        if (!v) return cb?.({ ok: false, error: "Type something first." });
        if (t.reject && close(v, t.reject)) return cb?.({ ok: false, error: t.rejectMsg || "Try something else." });
      } else if (t.type === "draw") {
        if (typeof v !== "string" || v.length > 7e5 || !/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(v)) return cb?.({ ok: false, error: "That drawing did not send. Try again." });
      } else if (t.type === "number") {
        v = Math.round(Number(value));
        if (!Number.isFinite(v) || v < -1e9 || v > 1e9) return cb?.({ ok: false, error: "Enter a number." });
      } else if (t.type === "choose") {
        if (!t.choices.some((c) => c.key === v)) return cb?.({ ok: false });
      } else return cb?.({ ok: false });
      cb?.({ ok: true });
      player.last = null;
      record(room, st, player, t, v);
    });
    const BOT_WHISPERS = ["Shhh! Your secret is safe with me.", "Who, me? I saw nothing.", "Deal. I am voting for you. Maybe.", "Too late, I already told everyone.", "Interesting... very interesting."];
    socket.on("player:whisper", ({ to, text } = {}, cb) => {
      if (!player || !room) return cb?.({ ok: false });
      const now = Date.now();
      if (now - (player.lastW || 0) < 3500) return cb?.({ ok: false, error: "Easy! One whisper every few seconds." });
      const t = room.players.find((x) => x.id === to);
      text = clean(text, 80);
      if (!t || t.id === player.id || !text) return cb?.({ ok: false, error: "Pick someone and write a message." });
      player.lastW = now;
      if (t.socket) io.to(t.socket).emit("whisper", { from: player.name, avatar: player.avatar ?? null, text });
      if (room.host) io.to(room.host).emit("whispered", { from: player.name, fa: player.avatar ?? null, to: t.name, ta: t.avatar ?? null });
      if (t.bot) {
        const me = player;
        setTimeout(() => {
          if (me.socket) io.to(me.socket).emit("whisper", { from: t.name, avatar: t.avatar ?? null, text: BOT_WHISPERS[crypto2.randomInt(BOT_WHISPERS.length)] });
        }, 1800 + crypto2.randomInt(1500));
      }
      cb?.({ ok: true });
    });
    socket.on("disconnect", () => {
      if (!room) return;
      if (isHost && room.host === socket.id) {
        room.host = null;
        const r = room;
        r.reaper = setTimeout(() => {
          cancel(r);
          rooms.delete(r.code);
          r.players.forEach((p) => p.socket && io.to(p.socket).emit("kicked", "The host closed the game."));
        }, 10 * 60 * 1e3);
        sync(room);
      } else if (player && player.socket === socket.id) {
        player.connected = false;
        player.socket = null;
        sync(room);
        checkDone(room);
      }
    });
  });
  server.listen(PORT, () => console.log(`The Party List is running on http://localhost:${PORT}`));
})();
