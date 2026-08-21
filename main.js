const prompt = require("prompt-sync")({ sigint: true });

const hat = "^";
const hole = "O";
const fieldCharacter = "░";
const pathCharacter = "*";

class Field {
  // สร้างฟิล
  // - สร้างฟิลตามความสูงและความกว้างที่กำหนด
  // - สร้างหลุม หมวก และตำแหน่งเริ่มต้นของผู้เล่น
  constructor(height, width, holePercentage = 0.2) {
    this.height = height;
    this.width = width;

    // สร้างฟิลและสุ่มวางหลุมกับหมวก
    this.field = this.generateField(height, width, holePercentage);

    // สุ่มตำแหน่งเริ่มต้นของผู้เล่น
    // ต้องเป็นช่องว่างเท่านั้น ไม่ทับหลุมหรือหมวก
    const startPosition = this.randomEmptyPosition();

    this.positionX = startPosition.x;
    this.positionY = startPosition.y;
  }

  // สุ่มสร้างหลุมและหมวก
  // - สร้างฟิลว่างก่อน
  // - สุ่มวางหลุมตามเปอร์เซ็นต์ที่กำหนด
  // - สุ่มวางหมวกในตำแหน่งที่เป็นช่องว่าง
  generateField(height, width, holePercentage) {
    const newField = [];

    // สร้างฟิลว่างทั้งหมดก่อน
    for (let row = 0; row < height; row++) {
      const newRow = [];

      for (let col = 0; col < width; col++) {
        newRow.push(fieldCharacter);
      }

      newField.push(newRow);
    }

    // สุ่มวางหลุมตามเปอร์เซ็นต์ที่กำหนด
    for (let row = 0; row < height; row++) {
      for (let col = 0; col < width; col++) {
        if (Math.random() < holePercentage) {
          newField[row][col] = hole;
        }
      }
    }

    // สุ่มวางหมวก 1 อัน - หมวกต้องไม่ทับหลุม
    let hatPlaced = false;

    while (!hatPlaced) {
      const randomRow = Math.floor(Math.random() * height);

      const randomCol = Math.floor(Math.random() * width);

      if (newField[randomRow][randomCol] === fieldCharacter) {
        newField[randomRow][randomCol] = hat;
        hatPlaced = true;
      }
    }

    return newField;
  }

  // สุ่มตำแหน่งเริ่มต้นของผู้เล่น
  // - สุ่มตำแหน่ง X และ Y
  // - ตรวจสอบว่าตำแหน่งนั้นเป็นช่องว่าง
  // - ผู้เล่นต้องไม่เริ่มบนหลุมหรือหมวก
  randomEmptyPosition() {
    let found = false;
    let x;
    let y;

    while (!found) {
      // สุ่มตำแหน่ง X และ Y
      x = Math.floor(Math.random() * this.width);

      y = Math.floor(Math.random() * this.height);

      // ตรวจสอบว่าช่องนั้นว่างไหม
      if (this.field[y][x] === fieldCharacter) {
        found = true;
      }
    }

    return { x, y };
  }

  // แสดงฟิล
  // - แสดงฟิลทั้งหมดใน Console
  // - แสดง * แทนตำแหน่งปัจจุบันของผู้เล่น (ตำแหน่งอื่นๆ แสดงค่าดั้งเดิม)
  print() {
    for (let row = 0; row < this.field.length; row++) {
      let line = "";

      for (let col = 0; col < this.field[row].length; col++) {
        if (row === this.positionY && col === this.positionX) {
          // แสดงตำแหน่งปัจจุบันของผู้เล่น
          line += pathCharacter;
        } else {
          // แสดงข้อมูลของช่องนั้นในฟิล
          line += this.field[row][col];
        }
      }

      console.log(line);
    }
  }

  // ตรวจสอบตำแหน่งที่จะเดินไป
  // - ตรวจสอบว่าเดินออกนอกฟิลไหม
  // - ตรวจสอบว่าตกหลุมหรือเจอหมวก
  // - ถ้าเดินได้ให้อัปเดตตำแหน่งของผู้เล่น
  checkAndMove(newX, newY) {
    // ตรวจสอบว่าเดินออกนอกฟิลไหม
    if (
      newY < 0 ||
      newY >= this.field.length ||
      newX < 0 ||
      newX >= this.field[0].length
    ) {
      console.log("🚫 คุณออกนอกเขต กลับเข้ามา!");

      process.exit();
    }

    // เก็บข้อมูลของช่องที่ผู้เล่นกำลังจะเดินไป
    const nextSpot = this.field[newY][newX];

    // ถ้าช่องถัดไปเป็นหลุม = ผู้เล่นแพ้
    if (nextSpot === hole) {
      console.log("💀 คุณพลาด?? เล่นใหม่!!");

      process.exit();
    }

    // ถ้าช่องถัดไปเป็นหมวก = ผู้เล่นชนะ
    if (nextSpot === hat) {
      console.log("🎉 คุณ จะ! จะ! จะ! จะ! เจอหมวก!");

      process.exit();
    }

    // อัปเดตตำแหน่งผู้เล่นใหม่ (แก้โดยเไ)
    // (ไม่ต้องแก้ไข field ถาวรตรงตำแหน่งเก่า เพราะ print() จะวาดตำแหน่งปัจจุบัน
    //  ทับให้เองทุกครั้งอยู่แล้ว พอผู้เล่นขยับ ตำแหน่งเก่าจึงกลับไปแสดงค่าดั้งเดิมของมัน
    //  แทนที่จะค้างเป็น * ตลอดไป)
    this.positionX = newX;
    this.positionY = newY;
  }

  // เดินขึ้น
  // - ขยับผู้เล่นขึ้น 1 ช่อง
  // - ค่า Y ลดลง 1
  moveUp() {
    this.checkAndMove(this.positionX, this.positionY - 1);
  }

  // เดินลง
  // - ขยับผู้เล่นลง 1 ช่อง
  // - ค่า Y เพิ่มขึ้น 1
  moveDown() {
    this.checkAndMove(this.positionX, this.positionY + 1);
  }

  // เดินซ้าย
  // - ขยับผู้เล่นไปทางซ้าย 1 ช่อง
  // - ค่า X ลดลง 1
  moveLeft() {
    this.checkAndMove(this.positionX - 1, this.positionY);
  }

  // เดินขวา
  // - ขยับผู้เล่นไปทางขวา 1 ช่อง
  // - ค่า X เพิ่มขึ้น 1
  moveRight() {
    this.checkAndMove(this.positionX + 1, this.positionY);
  }
}

// สร้างเกม
// - สร้างฟิลขนาด 8x8
// - สุ่มหลุมประมาณ 20% ของพื้นที่ทั้งหมด
const game = new Field(8, 8, 0.2);

// รับคำสั่งและเริ่มเกม
// - แสดงฟิลปัจจุบัน
// - รับคำสั่งจากผู้เล่น
// - เรียก Method ตามทิศทางที่เลือก
// - เล่นต่อไปจนกว่าจะชนะหรือแพ้
while (true) {
  // แสดงฟิล
  game.print();

  // รับคำสั่งจากผู้เล่น
  const answer = prompt("จะเดินไปทางไหน? (w/a/s/d): ");

  // เดินขึ้น
  if (answer === "w") {
    game.moveUp();

    // เดินลง
  } else if (answer === "s") {
    game.moveDown();

    // เดินซ้าย
  } else if (answer === "a") {
    game.moveLeft();

    // เดินขวา
  } else if (answer === "d") {
    game.moveRight();

    // กรณีผู้เล่นพิมพ์คำสั่งไม่ถูกต้อง
  } else {
    console.log("พิมพ์ผิดนะ ใช้ w, a, s หรือ d เท่านั้น");
  }
}
