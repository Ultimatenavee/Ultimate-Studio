# อัปเดต Datacenter และ Device Library

## ส่งออก Rack และติดตั้งการ์ดใน Bayface

- ใน Datacenter เลือกตู้แล้วเปิดรายละเอียด Rack กด **ภาพ PNG** หรือ **รายงาน PDF** ปุ่มในหน้าส่งไป Bayface จะออกรายงานเฉพาะตู้หลัก แม้เลือกส่งหลายตู้ ใน Bayface ใช้ปุ่มใน Inspector ของตู้ที่เลือก
- รายงานสรุปตำแหน่ง U อุปกรณ์ Serial การ์ด กำลังไฟ และรายการสายตามข้อมูลที่บันทึกไว้ ถ้ามีหลายหน้า PNG จะรวมใน ZIP ส่วน PDF รวมทุกหน้าเป็นภาพเพื่อรักษาฟอนต์ไทย จึงเลือกข้อความไม่ได้
- ใน Bayface เลือกเครื่อง เปิด Inspector กด **ติดตั้งการ์ด · Chassis** ค้นหาการ์ดหรือ BOM แล้วลากลงช่องสีเขียว หรือแตะการ์ดแล้วแตะช่อง กด **บันทึกการ์ด** ตรวจสายเดิมก่อนเปลี่ยนการ์ด หากพอร์ตที่ใช้จะหายต้องจัดสายใหม่ก่อน สายในตู้แยกช่องด้านข้างและสายข้ามตู้ใช้รางบน
- เลือกการ์ดที่ติดตั้งแล้วในหน้าจัดการการ์ดหรือคลิกหน้าการ์ดใน Bayface แล้วกด Delete หรือปุ่ม **ถอดการ์ด** จากนั้นกด **บันทึกการ์ด** ปิดหน้าต่างเพื่อยกเลิกได้ การถอดจากแผงข้างตู้ 3D และผัง IU ของ DWDM บันทึกทันที
- X4 ที่เพิ่มใหม่ใน Datacenter มีชุดตัวอย่างจาก display device จำนวน 19 รายการ ตัดชื่อเครื่องและข้อมูลระบุตัวตนออก ช่อง 4 ไม่มีข้อมูล ชุดนี้แสดงประเภทและบทบาทเท่านั้น ไม่มี BOM หรือรุ่นซอฟต์แวร์ จึงไม่สร้างพอร์ต LPU จากสถานะ เลือกถอดหรือใส่คืนเฉพาะ LPU 1–3 และ MPU 5 Master / 6 Slave ได้ ผังที่ถอดบางใบจะแสดงเป็นแบบร่าง ส่วน SFU, CLK, PWRA และ FAN เป็นข้อมูลประกอบ โครงการเดิมที่ระบุ BOM ไว้แล้วคงการตั้งค่าเดิม
- ทดสอบด้วย node scripts/verify-rack-sheet.cjs บน Edge เพิ่ม --touch หรือ --ipad เพื่อจำลองขนาดและอินพุตสัมผัส ครอบคลุม M8, M14, X4, Nokia 7750 SR-7s, 7250 IXR-6 และ IXR-R6d

## ขอบเขตการพัฒนารอบก่อน

ฐานที่ทดสอบคือ commit 0a51c88d4990606d0eb083a06793626760d88333 ของ Ultimatenavee/Ultimate-Studio บน main โปรเจกต์นี้ใช้ Node 24 เริ่มด้วย npm ci แล้วใช้ npm run local เปิด http://127.0.0.1:8080/ หลังแก้ซอร์สให้รัน node scripts/build-datacenter.mjs หรือ npm run build:pages

ไม่พบ PROMPT-NEXT-TH.md และ CSV ต้นทาง จึงใช้คำขอในแชต DATACENTER-TH.md ข้อมูลในรีโพ และเอกสารอ้างอิงด้านล่าง CSV ในชุดส่งมอบเป็นผลตรวจที่สร้างขึ้นใหม่

## การแก้ไขรอบล่าสุด

### ห้องจัดแสดงและแผงอุปกรณ์

Device Library ปี 2026 และ 2126 มีอุปกรณ์และอุปกรณ์เสริม 54 รุ่น รวมกับโมดูลจัดแสดง 49 รายการเป็น 103 รายการ ปรับขอบพื้น Access หลังจัดวางแถวใหม่ ตรวจไม่ให้พื้นที่ทับกับ Switch และเตรียมชุดภาพย่อให้ตรงกับคลัง ใน F1A แยกการแสดงหน้าแผงออกจากภาพมุมเอียงเพื่อลดภาพซ้อนของฝาบน ตรวจภาพหน้าตรงและมุมเฉียงได้ใน compare.html

### หน้าตู้และทางเดินสาย

- เลื่อนรางหน้า อุปกรณ์และจุดต่อเข้าด้านใน 120 มม. เพิ่มช่องแนวตั้งในตู้ทั้งสองข้างและช่องออกด้านบน ปรับจุดเลือกและลากตามความลึกใหม่ สาย ODF ในตู้ตัวอย่างเก็บด้านในด้วย
- ตู้ในฉากเป็นแบบเปิด ใช้ระนาบทดสอบด้านในที่ 605 มม. จากกึ่งกลางตู้ ซึ่งเผื่อจากขอบหน้า 20 มม. เป็นเกณฑ์จำลองของโปรแกรม ตรวจผิวสายรวมราง 728 เส้นทดสอบในตู้หมุน 4 ทิศ จุดหน้าสุดอยู่ที่ 594.7 มม. เหลือ 10.3 มม. ในกรณีที่ทดสอบเท่านั้น
- ระบบลดระยะห่างระหว่างแนวสายเมื่อแน่นมาก จึงยังมีโอกาสซ้อนกัน ไม่ได้ตรวจการบรรจุราง รัศมีดัด หัวต่อเฉพาะรุ่น หรือการชนบานพับของตู้จริง
- สายใหม่เลือกซ้ายหรือขวาตามตำแหน่งช่องจริงและจำนวนสายที่มีอยู่ เลือกทิศเองได้ ระบบเก็บทิศที่เลือกไว้ในผัง สายเดิมคงทิศเดิม อุปกรณ์หลาย U ใช้รางบนเมื่อช่องอยู่ครึ่งบนและมี U ว่าง ป้ายสองปลายใช้วัตถุร่วมกันเฉพาะตอนชี้สาย
- ตรวจการชี้สาย การเลือกด้วยทัช การแก้ไข การบันทึกซ้ำและการถอดสายด้วย Edge ในโปรไฟล์ทดสอบแยกจากผู้ใช้

### Cisco ISR

ใช้[ภาพหลัง 1941](https://sklep.comel-it.com/pol_pl_CISCO1941-SEC-K9-2x-1G-RJ45-3x-EHWIC-256MB-CF-512MB-DRAM-lic-Security-VPN-2RU-Cisco-ISR-G2-Router-6432_8.jpg) และ[คู่มือ Cisco 1900](https://www.cisco.com/c/en/us/td/docs/routers/access/1900/hardware/installation/guide/1900_HIG/19over.html) ตรวจตำแหน่ง GE0/0 บน USB และ GE0/1 ข้าง Console ปรับภาพและจุดต่อในสามมิติพร้อมกัน

เทียบโครงด้านหลังจาก[ภาพตู้ 3925](https://www.ebay.com/itm/401496723931) และ[ภาพ 3945](https://bzhonz.com/img/item640/Cisco3945%20C3900-SPE150_K9-3.jpg) แล้วใช้[คู่มือ Cisco 3900 รูป 1-13 และ 1-14](https://www.cisco.com/c/en/us/td/docs/routers/access/2900/hardware/installation/guide/Hardware_Installation_Guide/Overview.html) ระบุตำแหน่งพอร์ตของ SPE 200/250 สำหรับรุ่น 3925E และ 3945E ที่มีในรายการ แผงปิดด้านขวา 3925E แยกจากช่อง SM ของ 3945E ภาพที่สร้างเป็นภาพจำลองวาดใหม่ รุ่น E ยังคงใช้รายการพอร์ตและโครงการเดิม

ค้นหา Cisco 3925 หรือ Cisco 3945 ใน Device Library เพื่อวางลงตู้ขนาด 3U แล้วต่อสายได้โดยตรง มี 3 อินเทอร์เฟซ GE โดย GE0/1 และ GE0/2 เลือกใช้ RJ45 หรือ SFP ทีละอย่างต่อหมายเลขตาม[ตาราง 1-4 ของ Cisco](https://www.cisco.com/c/en/us/td/docs/routers/access/2900/hardware/installation/guide/Hardware_Installation_Guide/Overview.html) เลือก 3925E หรือ 3945E แล้วกด **ดูด้านหลัง** ใต้ชื่อรุ่น เพื่อหมุนดู 3925 (SPE 100) หรือ 3945 (SPE 150) โดยเฉพาะ อ้างอิง[ภาพจริง 3925 รูป 8](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1521.pdf#page=21) และ[ภาพจริง 3945 รูป 14](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1521.pdf#page=24) ควบคู่กับ[คู่มือ Cisco รูป 1-11 และตาราง 1-18](https://www.cisco.com/c/en/us/td/docs/routers/access/2900/hardware/installation/guide/Hardware_Installation_Guide/Overview.html) หน้าต่างเปรียบเทียบใช้ดูอย่างเดียว ปิดเพื่อกลับไปยังรุ่น E การติดตั้งใช้รายการของแต่ละรุ่นแยกกัน ช่อง PSU เป็นภาพจำลอง ไม่คำนวณวัตต์ที่ยังไม่มีข้อมูลยืนยัน

### Huawei M14 และ M8

ภาพหน้า M14 ใน Library คงภาพตัวอย่างของ Huawei ไว้ เมื่อวาง M14 ใหม่ใน Datacenter จะเริ่มด้วยผังตัวอย่าง 60 พอร์ต แยกจากโปรเจกต์ที่มีอยู่ เปิดเมนูเดินสาย เลือกแท็บการ์ด เลือก M14 แล้วกด **ลองชุด M14 แบบผสม** ตรวจผังก่อนกดบันทึก การเปลี่ยนการ์ดที่ทำให้สายเดิมขาดจะถูกปฏิเสธ เปลี่ยนกลับเป็นรายการพอร์ตเดิมได้ด้วยปุ่ม **ใช้ Interface List เดิม**

ตรวจ [Huawei Hardware Description ฉบับ 04 ปี 2020 หัวข้อ 6.3](https://data.nag.wiki/Huawei/Datasheet/NE8000/M8_M14_Boards.pdf#page=39) ครอบคลุม PIC 18 รุ่นในฉบับนี้ รวม 17 รุ่นสำหรับ M14 DC และ 17 รุ่นสำหรับ M8 DC มีรุ่นที่ใช้ร่วมกัน ชุดตัวอย่างเลียนแบบความหลากหลายของภาพ ไม่ได้ยืนยัน BOM จากภาพ บอร์ด E1 และ STM-1 สองแบบใช้วางแผงเท่านั้น รุ่น CR5D00EEGF73 ใช้โหมด 10 SFP โปรแกรมแสดงเวอร์ชันขั้นต่ำของ PIC แยกจากข้อกำหนด IPU ไม่รับรองกำลังไฟรวมของชุดจริงหรือความสามารถของซอฟต์แวร์รุ่นใหม่ทั้งหมด

### ตรวจลิงก์ 25G

เพิ่มโปรไฟล์ในเมนูเดินสาย 4 รายการตาม[เอกสาร Cisco ตาราง 2–4](https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/transceiver-modules/datasheet-c78-736950.html) ใช้ที่ 25G เท่านั้น เลือก SFP-25G-SR-S บน OM4 หรือ SFP-10/25G-LR-S, SFP-10/25G-LR-I และ SFP-25G-ER-I บน G.652 ตรวจ LC คู่ PC/UPC และ RS-FEC ของทั้งสองเครื่องก่อนเลือก โหมดนี้ไม่รองรับลิงก์ ER ที่ยาวเกิน 30 กม. ซึ่งต้องออกแบบเฉพาะ

ใส่ค่าการสูญเสียรวม A → B และ B → A เป็น dB เพื่อเทียบกำลังส่งต่ำสุดและสูงสุดหักการสูญเสียกับขอบเขตการรับของปลายทางทั้งสองด้าน ER ต้องใส่ทั้งคู่เนื่องจากเสี่ยงรับแสงเกิน ไม่คำนวณ dB จากระยะทาง ค่าที่ได้ไม่รวมผลจาก dispersion หรือการเผื่อการเสื่อมสภาพ และไม่ยืนยันว่าเครื่องแต่ละรุ่นรองรับ SKU นั้น บันทึกไปกับสายและส่งออก CSV ได้

### ผลทดสอบ

ชุดทดสอบรวมรายงาน 199 บรรทัด PASS รวมการ์ด Nokia, DWDM, การตรวจ SFP28 ตลอดจนการใช้ป้ายซ้ำและจุดต่อ Cisco ทดสอบด้วย Edge แยกต่างหากทั้งการวาง Cisco ลงตู้ การต่อสาย 25G การปฏิเสธค่าที่ไม่ผ่าน การส่งออกและโหลดซ้ำที่ 1440×900, 393×852 และ 820×1180 ผลวัดกล้องคงที่ 12 ฉากใน Edge สองรอบ หลังแก้ได้ PC 34.3–60.1 FPS, Mobile จำลอง 56.8–60.1 FPS และ iPad จำลอง 41.0–60.0 FPS ค่า Datacenter ปี 2126 บน PC ได้ 34.3 และ 35.7 FPS เมื่อทวนด้วยตัวเรนเดอร์ฐานเดิมในสภาพแวดล้อมเดียวกันได้ 56.6 FPS ผลวัดนี้ใช้ช่วงสั้น 60 เฟรมต่อฉาก มีความแปรผันตามภาระเครื่องและไม่แยกผลของโค้ดออกจากสภาพแวดล้อมได้ทั้งหมด

เมื่อทดสอบ Datacenter ปี 2126 แยกบน PC โดยใช้เงื่อนไขแคชเหมือนกัน อุ่นระบบ 60 เฟรมแล้ววัด 240 เฟรมต่อรอบ เรียงรุ่นใหม่ → ฐาน → ฐาน → รุ่นใหม่ ได้รุ่นใหม่ 43.7 และ 56.3 FPS และฐาน 50.9 และ 59.8 FPS

ตัวเลขที่ HUD แสดงเมื่อเดินใน Datacenter รอบหนึ่งคือ PC 54, Mobile 30, iPad 22 FPS และเมื่อหมุนอุปกรณ์ 60 FPS ทั้งสามขนาด ตัวเลข HUD เป็นตัวอย่างช่วงสั้นบนพีซีเครื่องเดียว ต่างจากผลเฉลี่ยที่ใช้กล้องคงที่ระหว่างทดสอบ

รายงานภาพ 136 คู่ รวมภาพ Cisco รุ่นไม่มี E เทียบกับหน้าต่างเปรียบเทียบที่ 55efe1d และรวมภาพ X4 LPU และ Library กับภาพฟอร์ม Nokia และ DWDM ก่อนแก้ที่ ec52868 รวมถึงภาพก่อนแก้ที่ 3c7aef5 และฐานเดิม 0a51c88 ตาราง x4-compatibility.csv และ m-series-dc.csv สร้างจากกฎที่ใช้งานในโปรแกรมด้วย node scripts/export-board-audit.mjs ไม่ใช่ไฟล์ต้นฉบับที่ขาดอยู่ จำนวนพอร์ตในคอลัมน์ Profile อ้างอิงเฉพาะบอร์ด ต้องดู Match ควบคู่กัน

## การจัดตู้และการ์ด

- เลือก X4 แล้วค้นหา BOM หรือรหัสการ์ด โปรแกรมตรวจสล็อตและ SFU 9 BOM กับ Software Version 14 ค่า รวมเลข SPC และข้อยกเว้น หากไม่มีคู่หรือเวอร์ชันไม่รองรับจะบอกเหตุผล การแก้ไขที่ไม่ผ่านจะไม่แทนที่แผนเดิม ส่วนชุดตั้งต้นใช้ BOM 03059130 และ V800R012C10SPC300 ตามซอร์สเดิม
- ตารางครอบคลุม MPU 5, Fixed Board 90 และ Mother Flexible Board 9 รวม 104 BOM รายการใหม่เก็บเป็น X4- ตามด้วย BOM เพื่อไม่ให้รหัสรุ่นซ้ำปะปนกัน ส่วนการ์ดเดิมสองรายการคง ID เดิมไว้
- มีผังพอร์ตอ้างอิง 80 BOM ส่วน MPU 5 BOM และ VSUI-400-E 1 BOM ไม่มีพอร์ตบริการในแบบจำลอง อีก 18 BOM ยังรอข้อมูลพอร์ตหรือการ์ดลูก ดูรายชื่อและสิ่งที่ต้องยืนยันใน x4-pending.csv แยก Fixed Board 9 ใบและ Mother Flexible Board 9 ใบ ตัวอย่าง CR8DE8KE8NCU ใน [Huawei Info-Finder](https://info.support.huawei.com/info-finder/vue/mbTool/en/enterprise/hardwarecenter?partNum=03050CMD&productModel=CR8DE8KE8NCU) ระบุ 03050CMD จึงไม่คัดลอกผังไปให้ 03050SUB แม้ชื่อรุ่นตรงกัน ข้อความรอยืนยันหมายถึงข้อมูลพอร์ตหรือบอร์ดลูกไม่พอ การจับคู่ได้ในตารางไม่รับรองกำลังไฟ RTU ความจุ ชนิด optics โหมดแบ่งพอร์ต หรือการติดตั้งจริง ลำดับ P บนการ์ดใหม่เป็นลำดับจำลอง
- X4 ใน Library คงภาพแผงอ้างอิงไว้ ในตู้แสดง LPU 4 แถวเต็มความกว้างและ MPU สองช่อง ใช้ผังเดียวกันทั้งหน้าการ์ด จุดต่อ 3D และ Bayface การเรียงและตำแหน่งจุดต่อเป็นภาพจำลอง ทดสอบ 12,440 จุดจาก 80 BOM × 4 สล็อตที่ความละเอียดสองระดับ
- ผังที่เพิ่ม 46 BOM อ้างอิงชื่อรุ่นและ Part Number ใน [Hardware Guide 2023 ฉบับ 06](https://www.scribd.com/document/754883363/NetEngine-8000-X-Hardware-Guide-PDF) และ [Hardware Guide 2025 ฉบับ 04](https://www.scribd.com/document/921911437/Hardware-Installation-Guide) ซึ่งเผยแพร่ผ่านบุคคลที่สาม ตรวจเช่นตาราง 3-466, 3-648, 3-711 ในฉบับแรก และ 3-224, 3-244, 3-251 ในฉบับหลัง เปิดดูที่มารายใบในตาราง X4 โดยกรอง **ผังพอร์ตใน Studio** ได้
- [03050DCJ ใน Huawei Info-Finder](https://info.support.huawei.com/info-finder/vue/mbTool/en/enterprise/hardwarecenter?partNum=03050DCJ&productModel=CR8D00EJKBCP) และ 03050DDP ใช้โหมดจำลอง 100G ต่อช่อง QSFP-DD ไม่จำลองการแบ่งพอร์ต ส่วน 03059078 จำกัดรวม 800G ในโปรแกรม ต้องตรวจหมายเลขช่องที่เปิดจริงก่อนใช้ กฎนี้ไม่ยืนยันว่ามี optics ที่เข้ากันในคลัง
- Nokia มี 14 แบบสำหรับวางแผน อ้างอิง [7750 SR-7s · XMA-s 4 แบบ](https://onestore.nokia.com/asset/f/205422/#page=6), [7250 IXR-6 · IMM 2 แบบ](https://www.nokia.com/asset/i/201561/#page=6) และ [7250 IXR-R6d · MDA 8 แบบ](https://www.nokia.com/asset/i/206658/#page=5) ดูตาราง nokia-adapters.csv ในชุดภาพเปรียบเทียบ คง ID พอร์ตเดิมของ XMA18, IMM36 และ MDA5 ไว้ การ์ดใหม่ใช้รหัสภายในและพิกัดภาพจำลอง ไม่ครอบคลุมทุกรุ่นย่อย การ์ดควบคุม และสิทธิ์ใช้งานจริง
- รองรับโมดูล SFP 1G และ QSFP+ 40G บน IMM48Q2 ในช่องที่กำหนด, QSFP+ 40G บน IMM36 และ SFP+ 10G ในกลุ่ม SFP28 ของ MDA18S ตรวจเพดานรวม XMA36A/B/D ตามชุดในโปรแกรม ตรวจ CPIOM, SFM และงบแบนด์วิดท์แชสซีจริงแยกต่างหาก ยังไม่เปิดการต่อสาย CFP2-DCO และ cSFP
- ผัง DWDM แสดงตำแหน่งว่างตามการ์ด แตะการ์ดที่ติดตั้งเพื่อย้ายหรือถอด ระบุ Subrack ID แล้วกดบันทึก ID หน้าตู้แสดงแผงปิดช่องที่ว่างในแผน และเก็บภาพตัวอย่างเดิมไว้ใน Library
- เลือก OSN 9800 M12 หรือ M24 บนตู้ หรือเข้า เดินสาย → แบบฟอร์มเดิม → การ์ด / DWDM เลือกแผน IU ของ Bayface ตรวจช่องเต็มความสูงและช่องซ้อน เลือก AUX, PIU, G2DAP, S2N504, G3CXCS หรือ G4CXP ตามแชสซี เก็บชื่อการ์ดเก่าที่ป้อนเองไว้ การ์ด DWDM ยังไม่มีการจำลองพอร์ตและความยาวคลื่นจริง

## เดินสาย

- หัวสายออกตรงจากพอร์ต แยกตามรางซ้ายหรือขวาที่ผู้ใช้เลือก มีฝาครอบและแถบรัดเมื่อมีพื้นที่ ช่อง U ที่ว่างยังใช้วางอุปกรณ์ได้ รางเป็นภาพช่วยวางแผนและจะจัดใหม่เมื่อย้ายเครื่อง ช่วงแนวตั้งที่ทับกันจะได้ช่องต่างกัน การเดินข้ามตู้ใช้รางด้านบน
- ชี้สายเพื่อดูป้าย A/B และไฮไลต์เฉพาะเส้น กดหรือแตะเพื่อเปิดรายละเอียด ป้ายพิมพ์และทะเบียนยังอยู่ที่ สายและป้าย บนจอสัมผัสใช้การแตะเพื่อดูรายละเอียด
- ปลายสาย Combo ล็อกด้วยรหัสกลุ่มร่วม T-Marc 340 และ 380 ใช้ SFP แถวบนกับ RJ45 แถวล่าง แยก Console ออกจากการเลือกพอร์ต T-Marc 340 ตามโปรไฟล์ Fiber/Copper หกคู่ รุ่นย่อยที่มี -F ต้องตรวจแยก
- เมื่อใช้ไฟเบอร์ กาง Optical Module เลือกสองฝั่งและกรอกระยะรวมเป็นเมตร ถ้าเว้นทั้งหมด ระบบยังตรวจสื่อ ความเร็ว และพอร์ตว่างตามแบบเดิม ตรวจคู่จาก 45 รายการไฟเบอร์ในเมนูเดินสาย โดยจับคู่ BiDi คนละด้านในชุดเดียวกันและตรวจหัว จำนวนเส้นใย รูปแบบโมดูล และระยะสูงสุดของทั้งสองฝั่ง กรณีต่างรุ่นหรือใช้โมดูลรุ่นเล็กในช่องใหญ่ที่ไม่มีข้อมูลยืนยันจะไม่ผ่านการตรวจแบบระบุโมดูล
- ระยะบนรางเป็นการประมาณจากภาพสามมิติ การตรวจโมดูลใช้ระยะที่กรอกเอง ยังไม่ตรวจงบแสง การผ่าน ODF หลายช่วง ค่าการสูญเสียจริง หรือรัศมีโค้งตามรุ่นสาย ระยะห่างในภาพไม่ใช่ตัวเลขมาตรฐาน มัดหนาแน่นมากอาจยังมีส่วนตัดกันบริเวณหัวสายและทางแยก ควรตรวจความจุของรางหน้างาน
- ใช้ C ค้างขณะเดินย่อตัว Ctrl ค้างยังทำงาน เลื่อนล้อเพื่อซูมกล้องระหว่างเดิน หลีกเลี่ยง Ctrl+W เนื่องจากเบราว์เซอร์อาจปิดแท็บก่อนส่งเหตุการณ์ให้แอป

## ตัวเลข FPS

ดูตัวเลขที่มุมขวาใน Datacenter, Device Library และหน้าหมุนอุปกรณ์ กดที่ตัวเลขเพื่อพับหรือกด FPS เพื่อแสดงใหม่ ค่าการแสดงผลใช้คีย์ uts-show-fps-v1 แยกจากผัง นับเฟรมที่เรนเดอร์จริงในฉากหลักประมาณทุก 2 วินาทีและใน Viewer ทุก 1 วินาที เมื่อฉากหยุดนิ่งระบบลดการวาดเพื่อประหยัดพลังงาน ตัวเลขอาจต่ำหรือเป็น 0 FPS ให้ลองเดิน หมุน หรือเปิดหมุนอัตโนมัติเพื่อดูค่าขณะเคลื่อนไหว

## หลักฐานและการทดสอบ

ฐาน X4 มาจาก web/x4-reference.json ที่เก็บจาก [Huawei Info-Finder Matched Parts](https://info.support.huawei.com/info-finder/search-center/en/enterprise/routers/netengine-8000-pid-252772223/hardwarecenter?keyword=02353CVY&productModel=CR8PBKP04AC0#matchRelation) ตาม DATACENTER-TH.md รอบนี้หน้าเว็บสาธารณะไม่แสดงตารางเต็ม จึงตรวจเทียบกับไฟล์เดิมทุกคู่ ไม่ได้ดึงตารางจับคู่ใหม่ ข้อมูลช่องบางรุ่นอ้างอิงชื่อบท Hardware Guide ใน [Info-Finder](https://info.support.huawei.com/info-finder/vue/en/enterprise/openSearch?keyword=CR8DEANCJXDB) ดู URL แยกที่ src/datacenter/x4-ports.js

อ้างอิง [Nokia SR SIM](https://documentation.nokia.com/sr/25-7/7x50-shared/srsim-installation-setup/appendices.html), [เอกสารตระกูล OSN](https://carrier.huawei.com/~/media/cnbgv2/download/products/networks/optix-osn-9800-m-en.pdf), [T-Marc 300](https://www.telco.com/wp-content/uploads/2024/06/T-Marc300_datasheet_A4.pdf#page=2) และ [Cisco ISR](https://www.cisco.com/c/en/us/td/docs/routers/access/4400/hardware/installation/guide4400-4300/C4400_isr/Overview.html) กฎบอร์ด DWDM สืบจาก Bayface ซึ่งมีข้อมูลจากผู้จำหน่ายภายนอกด้วย แนวการจัดสายอ้างอิง [CommScope การเดินและมัดสาย](https://www.commscope.com/globalassets/digizuite/1014180-01001551-ra.pdf#page=2) และ [รางแนวนอนและการเก็บระยะเผื่อ](https://www.commscope.com/globalassets/digizuite/53377-adcp-90-516-5-21-19-pdf.pdf#page=19)

รัน npm test และ node scripts/verify-managed.mjs สำหรับการทดสอบใน Node จากนั้นเปิดเซิร์ฟเวอร์เครื่องที่พอร์ต 8080 แล้วทดสอบ Edge แยกโปรไฟล์ด้วยคำสั่งต่อไปนี้

```
node scripts/verify-managed.cjs after
node scripts/verify-managed.cjs after --mobile
node scripts/verify-adapters.mjs
node scripts/verify-isr39.cjs
node scripts/verify-isr-placement.cjs
node scripts/verify-isr-placement.cjs --mobile
node scripts/verify-isr-placement.cjs --ipad
node scripts/verify-optical-budget.cjs
node scripts/verify-budget-routes.mjs
node scripts/verify-x4-panels.mjs
node scripts/verify-x4-table.cjs
node scripts/verify-views.cjs
node scripts/verify-fps.cjs
node scripts/verify-site-project.cjs
node scripts/verify-patching.cjs
node scripts/verify-x4-cables.cjs
node scripts/verify-x4-cables.cjs --touch
node scripts/verify-design-tools.cjs
node scripts/verify-design-tools.cjs --touch
node scripts/verify-tokyo-library.cjs
node scripts/compare-equipment.cjs after
node scripts/compare-studio.cjs after
node scripts/compare-studio.cjs control
node scripts/measure-2126.cjs
```

การทวนด้วย compare-studio control, สคริปต์ verify-views และโหมด before ของ verify-managed ใช้ไฟล์ฐาน web/index.html, web/datacenter-entry.js, web/dc-chunks, web/bayface-model.js และ web/x4-hardware.js จาก commit ฐานใน ../../work/base/web การวัดเปรียบเทียบต้องรัน compare-studio และ compare-equipment ด้วย before บนซอร์สฐานก่อนเปลี่ยนเวอร์ชัน ใช้โพรไฟล์แยกจากข้อมูลผู้ใช้เสมอ
