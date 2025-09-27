
document.querySelector('.js-transaction-list').innerHTML = transactions;

addtransaction();


function addtransaction() {
  let transactionsHTML = '';

  for(let i = transactions.length-1; i>=0; i--) {
    const transaction = transactions[i];
    const html = `<p class="transaction-style">${transaction}</p>`;
    transactionsHTML += html;
  }

  document.querySelector('.js-transaction-list').innerHTML = transactionsHTML;
}

