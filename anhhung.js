name = "Le Tri Loc";
mssv = 87232020170;
document.write("Tôi tên là " + name + " – MSSV: " + mssv + " sẽ quyết tâm trở thành 1 anh hùng JS");

level = 1;
xp = 0;
skillPoints = 5;
level++;
xp = 150 * (level - 1) + 200;
skillPoints = skillPoints + xp / 10;

document.write("<br>" + name + " sẽ là Anh Hùng Javascript");
document.write("<br>Cấp độ hiện tại của bạn là " + level);
strength = 0.6 * skillPoints + 0.1 * xp;
agility = 0.2 * skillPoints + 0.2 * xp;
intel = 0.2 * skillPoints + 10 * level;

document.write("<br>Chỉ số strength của bạn là " + strength);
document.write("<br>Chỉ số agility của bạn là " + agility);
document.write("<br>Chỉ số intel của bạn là " + intel);

level++;
xp = xp + 200;
document.write("<br>LEVEL UP! Chúc mừng bạn lên cấp " + level + "! XP +200");

tenNhap = prompt("Bạn tên gì?");
if (name == tenNhap) {
    console.log("Chính xác! Bạn có trí nhớ rất tốt! intel +5!");
    intel += 5;
} else {
    console.log("Tệ thật! Tên chính mình mà không nhớ sao?! intel -5!");
    intel -= 5;
}

phancap = "";
luachon = prompt("Bạn muốn chọn phân cấp nào? a: Chiến Binh | b: Sát Thủ | c: Thợ Săn");

switch (luachon) {
    case "a":
        phancap = "Chiến Binh";
        strength += 15;
        agility -= 10;
        intel -= 5;
        break;
    case "b":
        phancap = "Sát Thủ";
        strength -= 15;
        agility += 10;
        intel += 5;
        break;
    case "c":
        phancap = "Thợ Săn";
        strength -= 15;
        intel += 15;
        break;
    default:
        break;
}

level++;
xp = xp + 700;
document.write("<br>LEVEL UP! Chúc mừng bạn lên cấp " + level + "! XP +700");

// Thiết lập chỉ số nhân vật và đối thủ (Rồng Già)
level = 5;
var health = level + 100;
var dragonHealth = 600;
var dragonStr = 100;
var dragonAgi = 15;
var dragonInt = 80;
var gameContinue = true;

// Vòng lặp chiến đấu giữa Anh hùng và Rồng Già
while (gameContinue) {
    var heroHit = Math.random() * 100 > dragonAgi;
    if (heroHit) {
        dragonHealth -= strength;
        alert('TRẢM LONG! Bạn gây sát thương ' + strength + ' điểm cho Rồng!');
        if (Math.random() * 100 < intel) {
            dragonHealth -= strength * 2;
            alert('CHÍ MẠNG! Bạn gây sát thương chí mạng thêm ' + strength * 2 + ' điểm!');
        }
    } else {
        alert('XÍ HỤT! Rồng đã né được đòn tấn công!');
    }

    if (dragonHealth <= 0) {
        gameContinue = false;
        alert('CHIẾN THẮNG!!! Chúc mừng bạn đã chiến thắng!!!');
    } else {
        var dragonHit = Math.random() * 100 > agility;
        if (dragonHit) {
            health -= dragonStr;
            alert('HỎA CẦU! Rồng gây sát thương ' + dragonStr + ' điểm cho Bạn!');
            if (Math.random() * 100 < dragonInt) {
                health -= dragonStr * 2;
                alert('CHÍ MẠNG! Rồng gây sát thương chí mạng thêm ' + dragonStr * 2 + ' điểm!');
            }
        } else {
            alert('XÍ HỤT! Bạn đã tránh được đòn tấn công từ Rồng!');
        }
    }

    if (health <= 0) {
        gameContinue = false;
        alert('THẤT BẠI!!! Bạn đã bị Rồng đánh bại!');
    }
}
