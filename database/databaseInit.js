var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
function initDB() {
    return __awaiter(this, void 0, void 0, function () {
        var ddl, relations, dummy, db, _i, ddl_1, query, _a, relations_1, query, _b, dummy_1, query, error_1;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    require('dotenv').config();
                    _c.label = 1;
                case 1:
                    _c.trys.push([1, 15, , 16]);
                    ddl = require('fs')
                        .readFileSync(require('path').join(__dirname, 'ddl.sql'), { encoding: 'UTF-8' })
                        .split(';\n');
                    relations = require('fs')
                        .readFileSync(require('path').join(__dirname, 'relations.sql'), { encoding: 'UTF-8' })
                        .split(';\n');
                    dummy = require('fs')
                        .readFileSync(require('path').join(__dirname, 'dummy.sql'), { encoding: 'UTF-8' })
                        .split(';\n');
                    return [4 /*yield*/, require('mysql2/promise').createConnection({
                            // database: process.env.DB_NAME,
                            host: process.env.DB_HOST,
                            user: process.env.DB_USER,
                            password: process.env.DB_PASSWORD,
                            port: process.env.DB_PORT
                        })];
                case 2:
                    db = _c.sent();
                    _i = 0, ddl_1 = ddl;
                    _c.label = 3;
                case 3:
                    if (!(_i < ddl_1.length)) return [3 /*break*/, 6];
                    query = ddl_1[_i];
                    query = query.trim();
                    if (!(query.length !== 0 && !query.match(/\/\*/))) return [3 /*break*/, 5];
                    return [4 /*yield*/, db.query(query)];
                case 4:
                    _c.sent();
                    _c.label = 5;
                case 5:
                    _i++;
                    return [3 /*break*/, 3];
                case 6:
                    _a = 0, relations_1 = relations;
                    _c.label = 7;
                case 7:
                    if (!(_a < relations_1.length)) return [3 /*break*/, 10];
                    query = relations_1[_a];
                    query = query.trim();
                    if (!(query.length !== 0 && !query.match(/\/\*/))) return [3 /*break*/, 9];
                    return [4 /*yield*/, db.query(query)];
                case 8:
                    _c.sent();
                    _c.label = 9;
                case 9:
                    _a++;
                    return [3 /*break*/, 7];
                case 10:
                    _b = 0, dummy_1 = dummy;
                    _c.label = 11;
                case 11:
                    if (!(_b < dummy_1.length)) return [3 /*break*/, 14];
                    query = dummy_1[_b];
                    query = query.trim();
                    if (!(query.length !== 0 && !query.match(/\/\*/))) return [3 /*break*/, 13];
                    return [4 /*yield*/, db.query(query)];
                case 12:
                    _c.sent();
                    _c.label = 13;
                case 13:
                    _b++;
                    return [3 /*break*/, 11];
                case 14: return [2 /*return*/, Promise.resolve('🟢OK')];
                case 15:
                    error_1 = _c.sent();
                    throw error_1;
                case 16: return [2 /*return*/];
            }
        });
    });
}
initDB()
    .then(function (r) {
    console.log(r);
    process.exit();
})["catch"](function (e) {
    console.log('🔴', e);
    process.exit();
});
