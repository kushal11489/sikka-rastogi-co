/**
 * Converts a rupee amount into words using the Indian numbering system
 * (crore / lakh / thousand), e.g. 157616661.90 ->
 * "Rupees Fifteen Crore Seventy Six Lakh Sixteen Thousand Six Hundred
 *  Sixty One and Ninety Paise Only"
 *
 * Verified against the sample certificate's exact wording for
 * ₹15,76,16,661.90 during development — see conversation history.
 * Note: not designed for amounts of 1,000+ crore (~$120M+); at that scale
 * the crore-group word-conversion would need "thousand crore" handling,
 * which isn't implemented since it's far outside realistic use here.
 */

var ONES_WORDS = [
  "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
  "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen",
];
var TENS_WORDS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

function wordsBelow100(n) {
  if (n < 20) return ONES_WORDS[n];
  var tens = TENS_WORDS[Math.floor(n / 10)];
  var ones = n % 10;
  return ones ? tens + " " + ONES_WORDS[ones] : tens;
}

function wordsBelow1000(n) {
  var hundred = Math.floor(n / 100);
  var rest = n % 100;
  var parts = [];
  if (hundred) parts.push(ONES_WORDS[hundred] + " Hundred");
  if (rest) parts.push(wordsBelow100(rest));
  return parts.join(" ");
}

function indianNumberToWords(num) {
  num = Math.round(num);
  if (num === 0) return "Zero";
  var crore = Math.floor(num / 10000000);
  num %= 10000000;
  var lakh = Math.floor(num / 100000);
  num %= 100000;
  var thousand = Math.floor(num / 1000);
  num %= 1000;
  var rest = num;

  var parts = [];
  if (crore) parts.push(wordsBelow1000(crore) + " Crore");
  if (lakh) parts.push(wordsBelow100(lakh) + " Lakh");
  if (thousand) parts.push(wordsBelow100(thousand) + " Thousand");
  if (rest) parts.push(wordsBelow1000(rest));
  return parts.join(" ");
}

function amountToIndianRupeesWords(amount) {
  var isNegative = amount < 0;
  amount = Math.abs(amount);
  var rupees = Math.floor(amount);
  var paise = Math.round((amount - rupees) * 100);
  if (paise === 100) {
    rupees += 1;
    paise = 0;
  }
  var words = "Rupees " + (isNegative ? "Minus " : "") + indianNumberToWords(rupees);
  if (paise > 0) {
    words += " and " + wordsBelow100(paise) + " Paise";
  }
  words += " Only";
  return words;
}

function formatINR(amount) {
  var n = Number(amount) || 0;
  return "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
