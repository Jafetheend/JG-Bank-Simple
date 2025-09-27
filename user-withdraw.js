
function balancewithdraw() {                       
  const withdrawelement = document.querySelector('.js-withdraw-amount');
  const withdrawamount = Number(withdrawelement.value);
  const confirmation = document.getElementById('message');
  confirmation.innerHTML = '';

  if (isNaN(withdrawamount) || withdrawamount <= 0) {
    confirmation.innerHTML = 'ERROR! Enter Amount Greater Than 0000000.';
    return;
  }

  if(withdrawamount > totalbalance) {
    confirmation.innerHTML = 'Insufficient Funds.';
    return;
  }

  totalbalance = totalbalance - withdrawamount;

  confirmation.innerHTML = `Confirmed! $${withdrawamount} Was Withdrawn From Your Balance.`;
  document.querySelector('.js-total-balance').innerHTML = `$${totalbalance.toFixed(2)}`;
  withdrawelement.value = '';
  localStorage.setItem('Balance', JSON.stringify(totalbalance));

  transactions.push(`-$${withdrawamount.toFixed(2)} Withdrawn`);
  localStorage.setItem('transactionshistory', JSON.stringify(transactions));
}


function handledwithdrawkeydown(event) {
  if(event.key === 'Enter') {
    balancewithdraw();
  }
}