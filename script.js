// SEZIONE DATI
let totalMemory = 400;
let partitionSize = 100;  // dimensione fissa di ogni partizione
let partitions = [];
let processCounter = 1;

function setup() {
  createCanvas(400, 500);

  // creo le partizioni fisse
  let numberOfPartitions = totalMemory / partitionSize;

  for (let i = 0; i < numberOfPartitions; i++) {
    partitions.push({
      free: true,
      id: null
    });
  }

  createButton("Alloca processo")
    .position(20, 20)
    .mousePressed(allocate);

  createButton("Libera ultimo")
    .position(150, 20)
    .mousePressed(freeLast);
}

// SEZIONE DISEGNO

function draw() {
  background(240);

  let y = 80;

  for (let i = 0; i < partitions.length; i++) {

    if (partitions[i].free) {
      fill(180);
    } else {
      fill(255, 150, 150);
    }

    rect(150, y, 100, partitionSize);

    fill(0);
    textAlign(CENTER, CENTER);

    if (partitions[i].free) {
      text("FREE", 200, y + partitionSize / 2);
    } else {
      text("P" + partitions[i].id, 200, y + partitionSize / 2);
    }

    y += partitionSize;
  }

  fill(0);
  textAlign(LEFT);
  text("Memoria Totale: " + totalMemory, 20, 70);
}


// SEZIONE CALCOLI

// alloca nel primo blocco libero disponibile
function allocate() {

  for (let i = 0; i < partitions.length; i++) {

    if (partitions[i].free) {
      partitions[i].free = false;
      partitions[i].id = processCounter++;
      return;
    }
  }

  alert("Memoria piena!");
}


// Libera ultimo processo inserito
function freeLast() {
  for (let i = partitions.length - 1; i >= 0; i--) {
    if (!partitions[i].free) {
      partitions[i].free = true;
      partitions[i].id = null;
      return;
    }
  }
}
