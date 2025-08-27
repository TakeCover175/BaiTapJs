
// Helpers
const fmt = (v) => v.toLocaleString('vi-VN');
const out = (id, s) => document.getElementById(id).textContent = s;

// Câu 1
document.getElementById('btnC1').addEventListener('click', () => {
  let a = 10;
  let b = 20;
  // Giải thích theo giả định: b = a++ * 2 - b-- + -a;
  const step1 = a;           // a++: trả về 10
  a = a + 1;                 // a -> 11
  const part1 = step1 * 2;   // 10*2 = 20

  const step2 = b;           // b--: trả về 20
  b = b - 1;                 // b -> 19

  const part3 = -a;          // -11

  const expr = part1 - step2 + part3; // 20 - 20 - 11 = -11
  b = expr;                   // b -> -11

  const explain = [
    `Ban đầu: a=10, b=20`,
    `a++ => dùng 10 rồi a=11`,
    `b-- => dùng 20 rồi b=19`,
    `b = 10*2 - 20 + (-11) = -11`,
    `Kết quả: a=${a}, b=${b}`
  ].join('\n');

  out('outC1', explain);
});

// Câu 2
document.getElementById('btnC2').addEventListener('click', () => {
  let a = 5, b = 10, c = 15, d = 20;
  // c = a++ + b-- - -c + ++d;
  const a1 = a; a++;           // a1=5, a=6
  const b1 = b; b--;           // b1=10, b=9
  // - -c  === +c
  const c1 = c;                // c1=15
  d = d + 1; const d1 = d;     // ++d => d=21, d1=21
  c = a1 + b1 - (-c1) + d1;    // 5 + 10 + 15 + 21 = 51

  // a = b + 10 - c-- + d++;
  const c2 = c; c = c - 1;     // c2=51, c=50
  const d2 = d; d = d + 1;     // d2=21, d=22
  a = b + 10 - c2 + d2;        // a = 9 + 10 - 51 + 21 = -11

  // let tong = a++ + b-- - --c + ++d;
  const a2 = a; a = a + 1;     // a2=-11, a=-10
  const b2 = b; b = b - 1;     // b2=9, b=8
  c = c - 1; const c3 = c;     // --c => c=49, c3=49
  d = d + 1; const d3 = d;     // ++d => d=23, d3=23
  const tong = a2 + b2 - c3 + d3; // -11 + 9 - 49 + 23 = -28

  const explain = [
    `Sau dòng 1: a=6, b=9, c=51, d=21`,
    `Sau dòng 2: a=-11, b=9, c=50, d=22`,
    `Sau dòng 3: tong=${tong}, a=-10, b=8, c=49, d=23`,
  ].join('\n');

  out('outC2', explain);
});

// Câu 3
document.getElementById('btnC3').addEventListener('click', () => {
  let a = 5; let b = 6; let c;
  a = b++ + 3;        // a=6+3=9, b=7
  b = --b + ++a;      // b=6 + 10 = 16 (a=10)
  c = 2 * a + ++b;    // b=17; c=2*10 + 17 = 37
  b = 2 * ++c - a++;  // c=38; b=2*38 - 10 = 66; a=11

  const explain = [
    `Sau bước 1: a=9, b=7`,
    `Sau bước 2: a=10, b=16`,
    `Sau bước 3: a=10, b=17, c=37`,
    `Sau bước 4 (cuối): a=11, b=66, c=38`
  ].join('\\n');

  out('outC3', explain);
});

// Bài 4: lương nhân viên
document.getElementById('btnSalary').addEventListener('click', () => {
  const LUONG_NGAY = 100000;
  const days = Number(document.getElementById('days').value || 0);
  const salary = LUONG_NGAY * days;
  out('outSalary', `Lương = ${fmt(LUONG_NGAY)} × ${days} = ${fmt(salary)} đ`);
});

// Bài 5: trung bình 5 số
document.getElementById('btnAvg').addEventListener('click', () => {
  const inputs = Array.from(document.querySelectorAll('input.avg'));
  const nums = inputs.map(el => Number(el.value || 0));
  const sum = nums.reduce((s, v) => s + v, 0);
  const avg = sum / 5;
  out('outAvg', `Tổng = ${sum}\nTrung bình = ${avg}`);
});
