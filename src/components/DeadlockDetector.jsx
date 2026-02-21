function DeadlockDetector(allocation, max, instances) {

  if (!allocation.length || !max.length || !instances.length) {
    return { message: "Enter all values", safeSequence: [] };
  }

  let n = allocation.length;
  let m = instances.length;

  allocation = allocation.map(r => r.map(Number));
  max = max.map(r => r.map(Number));
  instances = instances.map(Number);

  let need = [];

  for (let i = 0; i < n; i++) {
    need[i] = [];
    for (let j = 0; j < m; j++) {
      need[i][j] = max[i][j] - allocation[i][j];
    }
  }

  let available = [...instances];

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      available[j] -= allocation[i][j];
    }
  }

  let finish = new Array(n).fill(false);
  let safeSequence = [];

  let count = 0;

  while (count < n) {

    let found = false;

    for (let i = 0; i < n; i++) {

      if (!finish[i]) {

        let possible = true;

        for (let j = 0; j < m; j++) {
          if (need[i][j] > available[j]) {
            possible = false;
            break;
          }
        }

        if (possible) {

          for (let j = 0; j < m; j++) {
            available[j] += allocation[i][j];
          }

          safeSequence.push("P" + i);
          finish[i] = true;
          found = true;
          count++;
        }
      }
    }

    if (!found) break;
  }

  if (finish.includes(false)) {
    return {
      message: "Deadlock Detected!",
      safeSequence: []
    };
  }

  return {
    message: "Safe State",
    safeSequence: safeSequence
  };
}

export default DeadlockDetector;