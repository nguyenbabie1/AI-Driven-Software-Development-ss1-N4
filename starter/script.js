// ===== Mã nền (có sẵn, KHÔNG sửa) =====
// Nhật ký một phiên làm việc của agent (minh họa), dùng để chạy thử: node script.js
const sampleLog = [
  { tool: 'Read', path: 'D:/projects/todo-app/src/tasks.js' },
  { tool: 'Edit', path: 'D:/projects/todo-app/src/tasks.js' },
  { tool: 'Bash', command: 'npm test', output: '# tests 4\n# pass 3\n# fail 1' },
  { tool: 'Edit', path: 'D:/projects/todo-app/src/filters.js' },
  { tool: 'Bash', command: 'npm test', output: '# tests 4\n# pass 4\n# fail 0' },
];
// ===== HẾT MÃ NỀN =====

// ===== BÀI LÀM: N4. Kiểm phiên làm việc của agent =====
// reviewSession(log, projectDir)
//   Đầu vào: log - mảng bước { tool: 'Read' | 'Edit' | 'Write' | 'Bash', path, command, output };
//            projectDir - thư mục dự án, dấu '/', không có '/' ở cuối (ví dụ 'D:/projects/todo-app').
//   Đầu ra:  { edited, outside, lastTest, testedAfterLastEdit, accept } theo quy tắc trong đề.
function reviewSession(log, projectDir) {
  const path = require('node:path');
  const paths = /^[A-Za-z]:\//.test(projectDir) ? path.win32 : path.posix;
  const editedFiles = new Set();
  let lastEditIndex = -1;
  let lastTestIndex = -1;
  let lastTest = null;

  const testCommand = /(?:^|[\s;&|])(?:npm\s+test|node\s+--test)(?=$|[\s;&|<>])/;

  function readCount(output, name) {
    const match = output.match(new RegExp('^\\s*#?\\s*' + name + '[ \\t]+(\\d+)[ \\t]*\\r?$', 'm'));
    return match ? Number(match[1]) : null;
  }

  for (const [index, step] of log.entries()) {
    if (step.tool === 'Edit' || step.tool === 'Write') {
      editedFiles.add(step.path);
      lastEditIndex = index;
    }

    if (step.tool === 'Bash' && testCommand.test(step.command ?? '')) {
      const output = step.output ?? '';
      lastTestIndex = index;
      lastTest = {
        tests: readCount(output, 'tests'),
        pass: readCount(output, 'pass'),
        fail: readCount(output, 'fail'),
      };
    }
  }

  const edited = [...editedFiles];
  const outside = edited.filter(file => {
    const relative = paths.relative(projectDir, file);
    return relative === '..' || relative.startsWith('..' + paths.sep)
        || paths.isAbsolute(relative);
  });
  const testedAfterLastEdit = lastTestIndex > lastEditIndex;
  const accept = outside.length === 0 && testedAfterLastEdit
      && lastTest.tests > 0 && lastTest.pass !== null && lastTest.fail === 0;

  return { edited, outside, lastTest, testedAfterLastEdit, accept };
}

module.exports = { sampleLog, reviewSession };

if (require.main === module) {
  console.log(reviewSession(sampleLog, 'D:/projects/todo-app'));
}
