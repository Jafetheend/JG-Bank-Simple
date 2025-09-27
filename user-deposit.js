
function balancedeposit() {
  const depositelement = document.querySelector('.js-deposit-amount');
  const depositamount = Number(depositelement.value);
  const confirmation = document.getElementById('message');
  confirmation.innerHTML = '';

  if (isNaN(depositamount) || depositamount <= 0 ) {
    confirmation.innerHTML = 'ERROR! Enter Amount Greater Than 0.';
    return
  }

  totalbalance = totalbalance + depositamount;

  confirmation.innerHTML = `Confirmed! $${depositamount} Was Added To Your Balance.`;
  document.querySelector('.js-total-balance').innerHTML = `$${totalbalance.toFixed(2)}`;
  depositelement.value = '';
  localStorage.setItem('Balance', JSON.stringify(totalbalance));

  transactions.push(`+$${depositamount.toFixed(2)} Deposited`);
  localStorage.setItem('transactionshistory', JSON.stringify(transactions));

}


function handledepositkeydown(event) {
  if(event.key === 'Enter') {
    balancedeposit();
  }
}

