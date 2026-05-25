export function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}m ${s}s`;
}

export function showModal(msg) {
  const modal = document.getElementById('modal');
  const modalMsg = document.getElementById('modal-msg');
  modalMsg.textContent = msg;
  modal.showModal();
}

export function renderRanking(rankings, newRecordId = null) {
  const rankingBody = document.getElementById('ranking');
  rankingBody.innerHTML = '';

  if (!rankings || rankings.length === 0) return;

  // Sort: cards descending, then time ascending
  rankings.sort((a, b) => {
    if (b.cardsNumber !== a.cardsNumber) {
      return b.cardsNumber - a.cardsNumber;
    }
    return a.timeSecs - b.timeSecs;
  });

  const createRow = (item, index) => {
    const tr = document.createElement('tr');
    if (item.id === newRecordId) {
      tr.classList.add('highlight');
    }
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${item.username}</td>
      <td>${item.email}</td>
      <td>${formatTime(item.timeSecs)}</td>
      <td>${item.cardsNumber}</td>
    `;
    return tr;
  };

  const createEllipsisRow = () => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td colspan="5" style="text-align:center;">...</td>`;
    return tr;
  };

  const total = rankings.length;
  
  if (total <= 5) {
    rankings.forEach((item, index) => {
      rankingBody.appendChild(createRow(item, index));
    });
  } else {
    for (let i = 0; i < 4; i++) {
      rankingBody.appendChild(createRow(rankings[i], i));
    }
    
    let newRecordIndex = -1;
    if (newRecordId) {
      newRecordIndex = rankings.findIndex(r => r.id === newRecordId);
    }
    
    if (newRecordIndex >= 4) {
      rankingBody.appendChild(createEllipsisRow());
      rankingBody.appendChild(createRow(rankings[newRecordIndex], newRecordIndex));
      if (newRecordIndex < total - 1) {
        rankingBody.appendChild(createEllipsisRow());
      }
    } else {
      rankingBody.appendChild(createEllipsisRow());
    }
  }
}
// UI rendering logic
