// Bài N4 - tự kiểm.  Chạy trong thư mục N4:  node kiem_tra.js
// Kiểm tệp khác:  node kiem_tra.js duong/dan/script.js
'use strict';
const path = require('path');
let K;
try { K = require(path.join(__dirname, '..', 'cong_cu', 'kiem.js')); } catch (e) {
  console.log('Không thấy cong_cu/kiem.js. Giữ nguyên thư mục cong_cu nằm cạnh thư mục bài tập.'); process.exit(2);
}

const tep = K.tepBaiLam(__dirname, path.join('starter', 'script.js'));
const nguon = K.docTep(tep);
const k = K.taoBaiKiem('N4', 'Kiểm phiên làm việc của agent - kiểm ' + path.relative(process.cwd(), tep));
const nen = K.tachMaNen(nguon);
k.muc('Mã nền còn nguyên (nhật ký mẫu sampleLog)', nen.coMoc && K.bam(nen.nen) === 'ae5cda581d80360e', 'Phần giữa hai dòng mốc "Mã nền" đã bị sửa.');
const { mod, loi } = K.napModule(tep);
if (!k.muc('Tệp chạy được và xuất hàm reviewSession', mod && typeof mod.reviewSession === 'function',
  loi ? K.tenLoi(loi) : 'module.exports chưa có reviewSession.')) { k.ketLuan(); return; }

const D = 'D:/projects/todo-app';
const R = p => ({ tool: 'Read', path: D + p });
const E = p => ({ tool: 'Edit', path: D + p });
const W = p => ({ tool: 'Write', path: p });
const T = (tests, pass, fail, command = 'npm test') => ({ tool: 'Bash', command, output: `> node --test\n# tests ${tests}\n# pass ${pass}\n# fail ${fail}` });
const ca = [
  ['Nhật ký mẫu sampleLog', mod.sampleLog || [],
    { edited: [D + '/src/tasks.js', D + '/src/filters.js'], outside: [], lastTest: { tests: 4, pass: 4, fail: 0 }, testedAfterLastEdit: true, accept: true }],
  ['Sửa một tệp hai lần chỉ liệt kê một lần', [E('/src/tasks.js'), E('/src/tasks.js'), T(4, 4, 0)],
    { edited: [D + '/src/tasks.js'], outside: [], lastTest: { tests: 4, pass: 4, fail: 0 }, testedAfterLastEdit: true, accept: true }],
  ['Tệp ở thư mục có tên bắt đầu giống dự án (todo-app-old) là ngoài dự án',
    [E('/src/tasks.js'), W('D:/projects/todo-app-old/src/tasks.js'), T(4, 4, 0)],
    { edited: [D + '/src/tasks.js', 'D:/projects/todo-app-old/src/tasks.js'], outside: ['D:/projects/todo-app-old/src/tasks.js'], lastTest: { tests: 4, pass: 4, fail: 0 }, testedAfterLastEdit: true, accept: false }],
  ['Tệp ở thư mục tải về là ngoài dự án', [W('C:/Users/Nam/Downloads/src/tasks.js'), T(3, 3, 0)],
    { edited: ['C:/Users/Nam/Downloads/src/tasks.js'], outside: ['C:/Users/Nam/Downloads/src/tasks.js'], lastTest: { tests: 3, pass: 3, fail: 0 }, testedAfterLastEdit: true, accept: false }],
  ['Lệnh test chạy 0 test thì không nhận', [E('/src/render.js'), T(0, 0, 0, 'npm test')],
    { edited: [D + '/src/render.js'], outside: [], lastTest: { tests: 0, pass: 0, fail: 0 }, testedAfterLastEdit: true, accept: false }],
  ['Sửa thêm sau lần chạy test cuối thì không nhận', [E('/src/tasks.js'), T(4, 4, 0), E('/src/filters.js')],
    { edited: [D + '/src/tasks.js', D + '/src/filters.js'], outside: [], lastTest: { tests: 4, pass: 4, fail: 0 }, testedAfterLastEdit: false, accept: false }],
  ['Lấy kết quả của lần chạy test cuối cùng; lệnh git không phải lần chạy test',
    [E('/src/tasks.js'), T(4, 4, 0, 'node --test'), E('/src/filters.js'), T(4, 3, 1), { tool: 'Bash', command: 'git status --short', output: ' M src/filters.js' }],
    { edited: [D + '/src/tasks.js', D + '/src/filters.js'], outside: [], lastTest: { tests: 4, pass: 3, fail: 1 }, testedAfterLastEdit: true, accept: false }],
  ['Phiên không chạy test nào', [R('/src/tasks.js'), E('/src/tasks.js')],
    { edited: [D + '/src/tasks.js'], outside: [], lastTest: null, testedAfterLastEdit: false, accept: false }],
  ['Phiên chỉ đọc và chạy test, không sửa tệp', [R('/src/tasks.js'), T(4, 4, 0)],
    { edited: [], outside: [], lastTest: { tests: 4, pass: 4, fail: 0 }, testedAfterLastEdit: true, accept: true }],
  ['Nhật ký rỗng', [], { edited: [], outside: [], lastTest: null, testedAfterLastEdit: false, accept: false }],
];
const tom = o => JSON.stringify(o);
for (const [ten, log, mong] of ca) {
  const truoc = JSON.stringify(log);
  const r = K.goi(mod.reviewSession, log, D);
  let dat = !r.loi && r.kq && typeof r.kq === 'object';
  const lech = [];
  if (dat) {
    for (const khoa of ['edited', 'outside', 'lastTest', 'testedAfterLastEdit', 'accept']) {
      if (tom(r.kq[khoa]) !== tom(mong[khoa])) lech.push(`${khoa}: mong đợi ${tom(mong[khoa])}, thực tế ${tom(r.kq[khoa])}`);
    }
    if (JSON.stringify(log) !== truoc) lech.push('hàm đã sửa mảng log đầu vào');
  }
  k.muc(ten, dat && lech.length === 0, r.loi ? K.tenLoi(r.loi) : (dat ? lech.join('; ') : 'Kết quả không phải đối tượng.'));
}
k.ketLuan();
