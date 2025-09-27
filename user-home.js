
prevtransaction();


function prevtransaction() {
  let transactionsHTML = '';

  for(let i = transactions.length-1; i>=transactions.length-5; i--) {
    const transaction = transactions[i];
    const html = `<p class="transaction-style">${transaction}</p>`;
    transactionsHTML += html;
  }

  document.querySelector('.js-transaction-list-2').innerHTML = transactionsHTML;
}

