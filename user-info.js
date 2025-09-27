let totalbalance = JSON.parse(localStorage.getItem('Balance'));
document.querySelector('.js-total-balance').innerHTML = `$${totalbalance.toFixed(2)}`;

const transactions = JSON.parse(localStorage.getItem('transactionshistory')) || [];






