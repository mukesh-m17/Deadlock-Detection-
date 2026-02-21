function DeadlockDetector(allocation, request, available) {
  if (!allocation.length || !request.length || !available.length) {
    return "Please enter all values";
  }

  let n = allocation.length;
  let m = available.length;

  let finish = new Array(n).fill(false);
  let work = [...available];
  let safeSequence = [];

  let progress = true;

  while (progress) {
    progress = false;

    for (let i = 0; i < n; i++) {
      if (!finish[i]) {

        let canRun = true;

        for (let j = 0; j < m; j++) {
          if (request[i][j] > work[j]) {
            canRun = false;
            break;
          }
        }

        if (canRun) {
          for (let j = 0; j < m; j++) {
            work[j] += allocation[i][j];
          }

          finish[i] = true;
          safeSequence.push("T" + i);
          progress = true;
        }
      }
    }
  }

  // Check deadlock
  let deadlocked = [];
  for (let i = 0; i < n; i++) {
    if (!finish[i]) {
      deadlocked.push("T" + i);
    }
  }

  if (deadlocked.length > 0) {
    return "Deadlock detected in: " + deadlocked.join(", ");
  }

  return "No Deadlock. Safe sequence: " + safeSequence.join(" → ");
}

export default DeadlockDetector;