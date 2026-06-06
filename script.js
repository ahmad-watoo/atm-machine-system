/* ==============================
   STEP 1 — BANK DATA
============================== */
var accounts = {
  '1234': { name: 'Ali Hassan',  balance: 75000  },
  '5678': { name: 'Sara Khan',   balance: 120000 },
};

var currentUser = null;   


/* ==============================
   STEP 2 — GET ALL ELEMENTS
============================== */
var pinScreen      = document.querySelector('.atm-user-pin');
var optionsScreen  = document.querySelector('.atm-options');
var balanceScreen  = document.querySelector('.atm-balance');
var withdrawScreen = document.querySelector('.atm-withdraw');
var depositScreen  = document.querySelector('.atm-deposit');

var pinInput       = document.getElementById('pin-input');
var submitPinBtn   = document.getElementById('submit-pin');

var checkBalBtn    = document.getElementById('check-balance');
var withdrawBtn    = document.getElementById('withdraw-cash');
var depositBtn     = document.getElementById('deposit-cash');
var exitBtn        = document.getElementById('exit');

var usernameEl     = document.getElementById('username');
var balanceAmtEl   = document.getElementById('balance-amount');
var backFromBal    = document.getElementById('back-to-options');

var withdrawInput  = document.getElementById('withdraw-amount');
var confirmWdBtn   = document.getElementById('confirm-withdraw');
var backFromWd     = document.getElementById('back-to-options-withdraw');

var depositInput   = document.getElementById('deposit-amount');
var confirmDepBtn  = document.getElementById('confirm-deposit');
var backFromDep    = document.getElementById('back-to-options-deposit');


/* ==============================
   STEP 3 — SHOW SCREEN HELPER
   Hides all screens, shows only one.
============================== */
function showScreen(screen) {
  pinScreen.style.display      = 'none';
  optionsScreen.style.display  = 'none';
  balanceScreen.style.display  = 'none';
  withdrawScreen.style.display = 'none';
  depositScreen.style.display  = 'none';

  screen.style.display = 'flex';
}


/* ==============================
   STEP 4 — MESSAGE HELPER
   Shows error or success message inside a screen.
   Pass the screen element and message text and type.
============================== */
function showMsg(screen, text, type) {
  // remove old message if any
  var old = screen.querySelector('.msg');
  if (old) old.remove();

  var div = document.createElement('div');
  div.className = 'msg ' + type;
  div.textContent = text;
  screen.appendChild(div);
}


/* ==============================
   STEP 5 — PIN SUBMIT
============================== */
submitPinBtn.addEventListener('click', function () {
  var pin = pinInput.value.trim();

  if (pin === '') {
    showMsg(pinScreen, 'Please enter your PIN.', 'error');
    return;
  }

  if (accounts[pin]) {
    // correct PIN
    currentUser = accounts[pin];
    pinInput.value = '';
    showScreen(optionsScreen);
  } else {
    // wrong PIN
    pinInput.value = '';
    showMsg(pinScreen, 'Incorrect PIN. Please try again.', 'error');
  }
});

// also allow pressing Enter key on PIN input
pinInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') submitPinBtn.click();
});


/* ==============================
   STEP 6 — CHECK BALANCE
============================== */
checkBalBtn.addEventListener('click', function () {
  usernameEl.textContent  = currentUser.name;
  balanceAmtEl.textContent = 'PKR ' + currentUser.balance.toLocaleString();
  showScreen(balanceScreen);
});

backFromBal.addEventListener('click', function () {
  showScreen(optionsScreen);
});


/* ==============================
   STEP 7 — WITHDRAW
============================== */
withdrawBtn.addEventListener('click', function () {
  withdrawInput.value = '';
  showScreen(withdrawScreen);
});

confirmWdBtn.addEventListener('click', function () {
  var amount = parseInt(withdrawInput.value);

  // validation 1 — must be a number
  if (!amount || amount <= 0) {
    showMsg(withdrawScreen, 'Please enter a valid amount.', 'error');
    return;
  }

  // validation 2 — must be multiple of 500
  if (amount % 500 !== 0) {
    showMsg(withdrawScreen, 'Amount must be a multiple of 500.', 'error');
    return;
  }

  // validation 3 — must have enough balance
  if (amount > currentUser.balance) {
    showMsg(
      withdrawScreen,
      'Insufficient balance. Available: PKR ' + currentUser.balance.toLocaleString(),
      'error'
    );
    return;
  }

  // all checks passed — deduct
  currentUser.balance -= amount;
  withdrawInput.value = '';
  showMsg(
    withdrawScreen,
    'PKR ' + amount.toLocaleString() + ' withdrawn successfully!\nNew balance: PKR ' + currentUser.balance.toLocaleString(),
    'success'
  );
});

backFromWd.addEventListener('click', function () {
  withdrawInput.value = '';
  showScreen(optionsScreen);
});


/* ==============================
   STEP 8 — DEPOSIT
============================== */
depositBtn.addEventListener('click', function () {
  depositInput.value = '';
  showScreen(depositScreen);
});

confirmDepBtn.addEventListener('click', function () {
  var amount = parseInt(depositInput.value);

  // validation — must be a number
  if (!amount || amount <= 0) {
    showMsg(depositScreen, 'Please enter a valid amount.', 'error');
    return;
  }

  // add to balance
  currentUser.balance += amount;
  depositInput.value = '';
  showMsg(
    depositScreen,
    'PKR ' + amount.toLocaleString() + ' deposited successfully!\nNew balance: PKR ' + currentUser.balance.toLocaleString(),
    'success'
  );
});

backFromDep.addEventListener('click', function () {
  depositInput.value = '';
  showScreen(optionsScreen);
});


/* ==============================
   STEP 9 — EXIT / LOGOUT
============================== */
exitBtn.addEventListener('click', function () {
  currentUser = null;
  pinInput.value = '';
  showScreen(pinScreen);
});