# Ultimate Topology Studio · Datacenter

## โปรเจกต์ของไซต์

เครื่องที่ยังไม่มีผังสามารถกด **สำรวจตู้ตัวอย่าง** เพื่อดูทางเดินระหว่าง R13 PE, R19 Aggregation, R14 Access และ R20 DWDM มีอุปกรณ์ 22 ชิ้นและสายตัวอย่าง 6 เส้น ผังนี้ใช้ชั้นวาง DWDM OptiX OSN 9800 M12 และ M24 จาก Bayface โดยต่อสายถึง ODF การเลือกบอร์ด DWDM ทำต่อใน Bayface ผังเดิมที่บันทึกไว้จะคงสภาพเดิม รวมถึงตู้ที่ตั้งใจถอดอุปกรณ์ออกจนว่าง

กดชื่อผังแล้วเลือก **บันทึกผังตัวอย่าง** เพื่อสร้างโปรเจกต์จากชุดสาธิต เมื่อเปิด 3D ครั้งแรกจะมีแสงที่ปุ่ม **2126 · T** พร้อมคำแนะนำที่แตะได้ หลังลองข้ามยุคหรือปิดคำแนะนำ ระบบจำการเลือก ในเบราว์เซอร์นั้นและเคารพการตั้งค่าลดการเคลื่อนไหว

สำหรับการเริ่มผังเปล่า ให้กรอกชื่อโปรเจกต์และชื่อไซต์ก่อนกด **เริ่มออกแบบ** เลือกจำนวนตู้ตั้งแต่ 1–24 ตู้ (ค่าเริ่มต้น 24 ตู้ว่าง) รหัสไซต์ อาคาร ชั้น ห้อง ผู้รับผิดชอบ และหมายเหตุเป็นข้อมูลเสริม รายละเอียดห้องจะถูกตั้งเป็นค่าเริ่มต้นของตู้ใหม่

- กดชื่อโปรเจกต์ด้านบนเพื่อแก้ข้อมูล ทำสำเนา หรือกด **บันทึกเป็นไฟล์** รายการ **บนเครื่อง** เปิดงานที่เคยบันทึกในเบราว์เซอร์เดียวกัน มีตัวเลือกใช้ผังเดิมสำหรับผู้ที่เคยออกแบบโดยยังไม่ได้ระบุไซต์
- ทุกการแก้ผังจะบันทึกใน localStorage ของไซต์นี้บนเบราว์เซอร์ที่ใช้อยู่ หากพื้นที่ไม่พอหรือมีการแก้ไขข้ามแท็บ ให้เก็บฉบับล่าสุดเป็นไฟล์ก่อนออก การล้างข้อมูลเว็บไซต์ทำให้สำเนาในเครื่องหายได้
- ย้ายเครื่องด้วยไฟล์ `.uts-dc.json` แล้วกด **เปิดไฟล์** บนหน้า Datacenter ปลายทาง ระบบตรวจรุ่นไฟล์ ตำแหน่ง U การ์ด พอร์ต และสาย แล้วสร้างสำเนาแยกให้ ชื่อซ้ำกับงานเดิมได้ ข้อมูลรวมผังตู้ หมายเลขเครื่อง การตั้งค่าพลังงาน การ์ด SFU ซอฟต์แวร์ ปลายสายและป้าย ชุดภาพและ 3D โหลดจากเว็บเมื่อเปิด
- **Bayface** ส่งข้อมูลต่อไปยังโปรเจกต์ Studio เลือกขอบเขตตู้และติ๊ก **แสดงสายและป้ายกำกับใน Bayface** ได้ทั้งก่อนส่งและบนหน้า Bayface ด้วย **ซ่อนสาย / แสดงสาย** การซ่อนเก็บรายการสายและพอร์ตไว้ เส้นใน Bayface และ SVG เป็นผังเชื่อมระหว่างอุปกรณ์ ส่วนเส้นในฉาก 3D แสดงเส้นทางตามพอร์ตและราง

## Nokia และตำแหน่งพอร์ต

- [7750 SR-7s](https://www.nokia.com/ip-networks/7750-service-router/) ขนาด 16U สำหรับชุด LVDC รวมชั้นจ่ายไฟ 3U จำลองสล็อต 1 แบบ [XMA-s 1.2T 18 ช่องพร้อม IA](https://onestore.nokia.com/asset/f/205422/) ที่ 100G
- [ตระกูล SR-1x](https://www.nokia.com/asset/f/212738/) ใช้ชื่อรุ่นตามตาราง Hardware specifications ขนาด 2U ได้แก่ 7750 SR-1x-92S, SR-1-92S, SR-1-46S, SR-1x-48D, SR-1-48D และ SR-1-24D
- [7250 IXR-e](https://onestore.nokia.com/asset/i/206825/) ชุด 24 SFP+, 8 SFP28 และ 2 QSFP28 ขนาด 1U, [IXR-6](https://www.nokia.com/asset/i/201561/) ขนาด 7U พร้อม IMM 36×100G และ [IXR-R6d](https://onestore.nokia.com/asset/i/206658) ขนาด 4U พร้อม MDA 5×100G ตาม [รุ่นแผงที่รองรับ](https://documentation.nokia.com/sr/25-7/7x50-shared/srsim-installation-setup/appendices.html)
- โครงตัวเครื่อง แผงหน้า ตำแหน่งช่องเสียบ และแผงหลังสร้างขึ้นเพื่อจำลองการวางผัง ชื่อพอร์ตเป็นตัวอย่างในโปรไฟล์ ใช้ช่องหลักหนึ่งช่องต่อสายหนึ่งเส้น การตรวจจับคู่สายคำนึงถึงสื่อทองแดงหรือไฟเบอร์และความเร็วร่วม การใช้งานจริงต้องตรวจเลข CLI, optics, breakout, license, IA และแบนด์วิดท์รวมของแต่ละชุดอีกครั้ง สำหรับ Nokia แบบ modular ใช้ชุดการ์ดอ้างอิงคงที่ การเปลี่ยนบอร์ดรายสล็อตมีใน Huawei เท่านั้น ค่าไฟที่ยังไม่ยืนยันคงสถานะไม่ทราบค่า
- สร้างภาพด้วย `node scripts/prepare-nokia.mjs` แล้ว build, `node scripts/compare-equipment.cjs library nokia-` และ `node scripts/bake-museum-sprites.mjs` ตรวจซ้ำด้วย `node scripts/verify-nokia.mjs` และ `node scripts/verify-nokia-browser.cjs`

## ริมน้ำปี 2126

กด **2126 · T** แล้วเลือก **บ่อปลา** ใน Datacenter หรือ Device Library เพื่อไปทางเดินนอกอาคาร กดหรือแตะผิวน้ำใกล้ตัวเพื่อสร้างคลื่น เดินกลับทางช่องเปิดกลางระเบียงหรือกด **กลับเข้าอาคาร** ถ้าเปลี่ยนกลับปี 2026 ขณะอยู่บนระเบียง จะย้ายเข้าด้านในประตู ปุ่มเสียงควบคุมเสียงเปลี่ยนยุค ฝีเท้า และเสียงธรรมชาติพร้อมกัน กด Esc เพื่อข้ามเอฟเฟกต์พร้อมหยุดเสียง

ใช้เวลาจากเฟรมจออัปเดตน้ำและปลา เป้าหมาย 60 ครั้งต่อวินาที และ 30 ครั้งต่อวินาทีสำหรับฉาก Datacenter ในคุณภาพ Low ขณะยืนนิ่ง ภาพสะท้อนปรับตามการเคลื่อนกล้อง รุ่นประหยัดใช้ภาพท้องฟ้าแทน สคริปต์ `node scripts/verify-pond-frames.cjs current` ตรวจเฟรมที่วาดจริง ชิ้นส่วนอุปกรณ์ขณะเดินข้ามตู้ การแตะน้ำ การเดินผ่านประตู และเสียงเปลี่ยนยุค

ชิ้นส่วนอุปกรณ์แบบ 3D ยังคงอยู่เมื่อเปลี่ยนตู้ที่ใกล้ที่สุด ใช้ระยะเฉพาะการเพิ่มรายละเอียดผิวหน้า สนิมจาก rusty_metal_04 แสดงบนแผ่นเหล็ก โครงและฐานตู้เฉพาะปี 2126 สร้างไฟล์ฉากและลายสนิมด้วย `node scripts/prepare-tokyo-garden.mjs "<path-to-tokyo-platform>" --spring` และสร้างดอกไม้ สัตว์ และเสียงประกอบด้วย `node scripts/prepare-tokyo-life.mjs "<path-to-tokyo-platform>"`

## รายละเอียดฉาก 2126

ใช้ภาพเรือนยอด 1536 px เปลือกไม้ 512 px ดิน มอส และพื้นสึก 2048 px กับตารางคลื่น 384 px เมื่อเปิดฉากละเอียด ภาพสะท้อนระยะใกล้คำนวณตามกล้องด้านบนบ่อและลดความถี่เมื่อกล้องอยู่นิ่ง มีชุดพื้นผิวขนาดเล็กสำหรับมือถือและโหมดประหยัด รวมถึงภาพสะท้อนจากท้องฟ้าแทนการเรนเดอร์ฉากซ้ำในโหมดดังกล่าว ชุดละเอียดสร้างเพิ่มด้วย `node scripts/prepare-tokyo-garden.mjs "<path-to-tokyo-platform>" --detail` ใบไม้ชั้นล่างยังคงความละเอียดต้นทาง 1024 px

## เปิดห้องและเปลี่ยนยุค

หลังเลือกงานหรือกดสำรวจ 3D ก่อน จะเปิดทางเดิน Datacenter กด **ออก** เพื่อดูภาพรวม เปิด **มุมมอง Rack** แล้วเลือกตู้เพื่อจัดวาง กด **◉ 2126** หรือ **T** เพื่อเดินทางผ่านหลุมดำ กดซ้ำเพื่อกลับปี 2026 การเปลี่ยนยุคใช้ตู้และข้อมูลออกแบบชุดเดิม กด Esc เพื่อจบเอฟเฟกต์ทันที การปิด Animation หรือเลือก Reduce Motion ของอุปกรณ์จะข้ามภาพเคลื่อนไหว เปิด `?year=2126` เพื่อเข้าปี 2126 โดยตรง

ปี 2126 ใช้โมเดลสามมิติที่ส่งออกจาก [Tokyo Platform ของ norio](https://github.com/norio/tokyo-platform/tree/7108fac20b84eff79ce883fa3d9161f4b738f5e5) ตาม [MIT License](web/assets/datacenter/tokyo/LICENSE.txt) ต้นไม้ เถาวัลย์ เฟิร์น โครงเหล็ก และโคมไฟมาจาก wildTrees, overgrowth และ canopy ในไฟล์ `platform.glb` ส่วนเมืองรอบนอกเป็นภาพพาโนรามา 360° ที่เรนเดอร์จาก buildCity และ afterCity หลอดไฟและโครงเหล็กใช้วัสดุปรับตามฉาก ดูที่มาของพื้นผิวใน [CREDITS](web/assets/datacenter/CREDITS.md)

กด **Library → เดินชม 3D** หรือ **พื้นที่ → Device Library 3D** เพื่อเดินชมอุปกรณ์ทั้งสองยุค กด **T** ในห้องใดก็ได้ ปีที่เลือกติดตามไปอีกห้องด้วย ปี 2026 ใช้แผ่นพื้นคอนกรีตจากโครงการ Tokyo Platform ร่วมกับลายรอยต่อพื้นอาคาร ส่วนปี 2126 เพิ่มพื้นสึก ผิวป่า มอส แอ่งน้ำ เงาไม้และระลอกคลื่นจากก้าวเดิน ห้องทั้งสองแบ่งปันโมเดลและพื้นผิวชุดเดียวกัน เมื่อเข้าใกล้เครื่องหรือเลือกอุปกรณ์จะเพิ่มรายละเอียดจากชุดโมเดลเดียวกับ Datacenter

กระดาษหมุนรอบหลุมดำระหว่างข้ามปี กด **บ่อปลา** ในปี 2126 เพื่อไปที่ขอบบ่อของห้องปัจจุบัน มีปลาว่ายพร้อมการขยับหาง 17 ตัวหรือ 9 ตัวในโหมดเบา ดอกบัว กอพืชน้ำ ใบไม้ปลิว และแสงหักเหจากผิวน้ำ อิงโค้ด lift, windfall, fish, pond, rivergrass และ ripples ของสถานี ปุ่มลำโพงเปิดปิดเสียงเฉพาะแอปและจำค่าในเบราว์เซอร์ เสียงจะเริ่มหลังจากการโต้ตอบกับหน้าเว็บ เดินบนพื้นปกติจะได้ยินเสียงส้นและปลายเท้า ปี 2126 เพิ่มเสียงลุยน้ำ ลมและเสียงนก

เมื่อกด 2126 ในห้อง กล้องเงยขึ้นจากตำแหน่งผู้เล่น เพดานเปิดให้เห็นท้องฟ้า วงแสงก่อตัวและยุบลงก่อนกล้องกลับมาที่มุมเดิม จากนั้นคลื่นแสงจะเปลี่ยนฉากจากไกลมาหาใกล้ ระบบใช้ระยะที่ใกล้กว่าของภาพปี 2026 และปี 2126 ในแต่ละพิกเซลร่วมกับลายจาก `patina.ts` และสมการใน `chronology.ts` ของ Tokyo Platform ระหว่างมองท้องฟ้าค้างไว้ ระบบใช้ภาพฉากเดิมซ้ำและขยับแสงใน shader เมื่อจบหรือกด Esc จะคืนทรัพยากรของภาพทั้งสองปี วัสดุคราบสนิมและตะไคร่มีผลเฉพาะโครงตู้ ตะแกรงและพื้น ป้าย U พอร์ต อุปกรณ์ และข้อมูลสายใช้ชุดเดิมตลอด

## เป้าหมายและการตรวจรับ

- เปิด Datacenter โดยตรง เดินด้วยกล้องบุคคลที่หนึ่งทั้งสองห้อง สลับไปดูแผนผัง มุมจัด Rack และโมเดล 360° ได้ คงการโหลดผัง การย้ายของ การคำนวณไฟ การ์ด Huawei การเดินสายและป้ายสายไว้
- โปรเจกต์ใหม่เริ่มจากตู้ว่างทุกตู้โดยไม่มีแผ่นปิด U ผังเก่าจะถอดเฉพาะอุปกรณ์ตัวอย่างที่ตรงกับตำแหน่ง ขนาด ชื่อและรุ่นเดิม เว้นอุปกรณ์ที่แก้ไขข้อมูล ต่อสาย หรือตั้งค่าไฟไว้ ตรวจสำเนาใน localStorage ชื่อเดิมต่อท้ายด้วย `-before-sample-cleanup` ได้ และกด Undo เพื่อคืนผังในเซสชันที่ย้ายข้อมูล ผังที่ฝังจาก Bayface จะใช้ข้อมูลจากโปรเจกต์โดยตรง
- Device Library แสดงภาพเรนเดอร์จากโมเดลในตู้ 52 รุ่น เริ่มจากด้าน Interface กด **พลิกด้าน** เพื่อดูอีกด้าน คลิกเพื่อดูแบบหมุนได้หรือลากไปวาง ตัวเลขพอร์ตนับจากรายการเดินสาย รวมช่อง Combo ที่ใช้ร่วมกันเป็นหนึ่งและไม่นับ Console สำหรับ PE ใช้รายการเริ่มต้นจนกว่าจะจัดการ์ดในตู้
- ตรวจสองห้องและเสียงด้วย `node scripts/verify-tokyo-library.cjs` และเก็บภาพตู้สี่รุ่นด้วย `node scripts/verify-pe-visuals.cjs after`
- ใช้ `npm test`, `node scripts/verify-garden.cjs`, `node scripts/verify-epoch.cjs`, `node scripts/verify-hybrid-lab.cjs`, `node scripts/verify-patching.cjs`, `node scripts/verify-design-tools.cjs` และ `node scripts/verify-design-tools.cjs --touch` เพื่อตรวจผังเก่าและการย้อนกลับ ภาพทั้งสองด้าน การเดินชม การข้ามยุคและการเดินสาย การทดสอบหน้าเว็บใช้ Edge กับเซิร์ฟเวอร์ localhost พอร์ต 8080 และจำลองขนาดจอมือถือกับ iPad
- สร้างหน้าการ์ดและส่วนประกอบฉากด้วย `node scripts/prepare-pe-plates.mjs` และ `node scripts/prepare-tokyo-life.mjs "<path-to-tokyo-platform>"` แล้วรัน `node scripts/build-datacenter.mjs`
- เมื่อต้องการสร้างไฟล์ใหม่ ใช้ `node scripts/prepare-tokyo-garden.mjs "<path-to-tokyo-platform>"` กับต้นฉบับ 7108fac และ `node scripts/compare-equipment.cjs library` กับเว็บในเครื่อง การ build ปกติใช้ผลลัพธ์ที่เก็บใน Git ได้เลย

ต้นทางเว็บใช้ `site.js` เลือกได้เฉพาะ Datacenter กับ Device Library 3D เดินชมทั้งสองห้องด้วยกล้องบุคคลที่หนึ่ง ตัวสร้าง GitHub Pages ตัดโฟลเดอร์ของอโยธยา มหานครศิริน และ Ragnarok ออกจากไฟล์เผยแพร่ เก็บซอร์สเก่าใน Git

## ต่อสายและพิมพ์ป้าย

ชี้สายเพื่อดูแสงเรืองตลอดแนวและรหัสสาย คลิกหรือแตะที่สายหรือป้ายเพื่อแก้รายละเอียดหรือถอดสาย หากมีหลายเส้นซ้อนกันให้เลือกตามป้ายและปลายสาย ตรวจอีกครั้งก่อนกดยืนยันถอด

1. วางอุปกรณ์เครือข่ายหรือ ODF ลงตู้ตั้งแต่สองเครื่อง กด **เดินสาย** เลือกชนิดสาย คลิกอุปกรณ์ต้นทางในฉาก 3D แล้วเลือกพอร์ต A ทำซ้ำที่ปลายทาง B หากอุปกรณ์อยู่นอกมุมกล้องให้เลือกตู้แล้วกด **ดูหน้าตู้** หรือเลือกเครื่องจากรายการ ใช้รายการพอร์ตในคลังและ Interface List ของชุด PE ที่เลือก ช่อง Combo ใช้ได้ทีละหัว
2. ระบบแยก Cat 6A สำหรับ RJ45 และ OS2 หรือ OM4 สำหรับไฟเบอร์ กด **ดูเหตุผล** เพื่ออ่านคำเตือนเรื่องชนิดหัว ความเร็วร่วม และพอร์ตที่ถูกใช้ จากนั้นกำหนดความเร็วร่วม สีปลอก รหัสสาย แนวรางซ้ายหรือขวา และความยาวเผื่อรวม รหัสต้องไม่ซ้ำ ระบบวาดสายเข้ารางแนวตั้งและพาดรางเหนือศีรษะเมื่อข้ามตู้ โดยคำนวณใหม่ตามตำแหน่ง U
3. เปิด **สายและป้าย** เพื่อแก้ไข ถอดสาย พิมพ์ป้าย A และ B ที่มีรหัสเดียวกันและบอกปลายทั้งคู่ หรือดาวน์โหลด CSV ระยะสายเป็นความยาวเส้นโค้งจำลองบวกความยาวเผื่อ ต้องวัดหน้างาน ตรวจชนิดหัว โมดูล คลื่น จำนวนเส้นใย และรัศมีโค้งที่ผู้ผลิตกำหนดก่อนใช้งานจริง
4. งานเดินสายชุดนี้ครอบคลุมสายข้อมูลและ ODF ส่วนค่าไฟยังใช้ระบบ Power planning เดิม แผนสล็อตและสายเก็บกับรหัสเครื่องในผัง รองรับ Undo/Redo และ Bayface ในโหมดฝัง การถอดเครื่องออกจะนำสายที่เกี่ยวข้องออกด้วย

แนวคิดรหัสสายและการจัดแนวอ้างอิง [Brady · TIA-606-C](https://www.bradyid.com/resources/tia-606-c-cable-labeling-standards) และ [Corning · Routing Patch Cords](https://www.corning.com/catalog/coc/documents/standard-recommended-procedures/003-207.pdf#page=12) รหัส DC-0001 เป็นตัวอย่างแก้ไขได้ การจำลองไม่ได้รับรองการติดตั้งตามมาตรฐาน

## ส่งงานไปออกแบบต่อใน Bayface

- กด **Bayface ↗** เลือกตู้หลักและขอบเขตแบบ ระบบเสนอให้รวมทุกตู้ที่เชื่อมกันด้วยสายทั้งขาเข้าและออก เลือกทุกตู้ที่มีอุปกรณ์หรือทุกตู้รวมตู้ว่างได้ ตรวจจำนวนตู้ อุปกรณ์ การ์ด และสายก่อนกด **ส่งไป Bayface**
- จากหน้า Datacenter ระบบสร้างโปรเจกต์ Studio ใหม่และบันทึกในเบราว์เซอร์ ชื่อเริ่มต้นขึ้นต้นด้วย Datacenter ตามด้วยชื่อตู้หลัก เมื่อเปิด Studio ครั้งถัดไป ให้เลือก **Project → เปิด Project ที่บันทึกในเครื่องนี้** ดาวน์โหลด JSON หากต้องการเก็บไฟล์แยก
- คลิกอุปกรณ์ใน Bayface เพื่อดูการ์ดและป้ายสายที่เชื่อมอยู่พร้อมตำแหน่งอีกฝั่งใน Inspector เปลี่ยนชื่อหรือย้าย U ได้โดยยังเก็บการ์ดและสายเดิม ถ้ายังมีสายต่ออยู่ ให้ถอดสายใน Simulator ก่อนเปลี่ยนรุ่น
- หากเปิด Simulator จาก Bayface งานจะเชื่อมกับโปรเจกต์เดิม ปุ่มกลับจะพาไปยังตู้ที่เลือกในแบบนั้น รองรับสูงสุด 24 ตู้ ตู้ละไม่เกิน 60U

## Huawei PE

คลิกที่ตัวเครื่อง Huawei PE แบบแยกการ์ดในตู้ เปิดแผงการ์ดด้านซ้ายหรือด้านล่างบนมือถือ เลือกการ์ดควบคุมหรือการ์ดพอร์ต ลากไปที่ช่องสีเขียวบนหน้าเครื่อง 3D หรือผังในแผง กดเลือกการ์ดแล้วแตะช่องแทนการลากได้ เลือกการ์ดที่ใส่แล้วเพื่อย้ายหรือกด **ถอด** บนมือถือกด **ย่อ** เพื่อเปิดพื้นที่เลือกเครื่อง การ์ดใบแรกเริ่มแผนสล็อตใหม่และปรับ Interface List ของเครื่องนั้นทันที ปุ่ม **คืน Interface List** คืนชุดอ้างอิง รวมถึงชุด X8A 109 พอร์ตที่มีอยู่ในโปรเจกต์ ระบบจะเตือนหากเปลี่ยนสล็อตแล้วทำให้พอร์ตที่ต่อสายหายไป

| แชสซีที่ใช้ในโปรแกรม | สล็อตควบคุม | สล็อตบริการ |
| --- | --- | --- |
| [NetEngine 8000 M8 DC](https://portal.dataprev.gov.br/sites/default/files/consultas_publicas/ata_consulta_publica_roteadores_concentracao_mpls.pdf#page=13) | IPU 9–10 | PIC 1–8 |
| [NetEngine 8000 M14 DC](https://portal.dataprev.gov.br/sites/default/files/consultas_publicas/ata_consulta_publica_roteadores_concentracao_mpls.pdf#page=14) | IPU 15–16 | PIC 1–14 |
| [NetEngine 8000 X4 AC/HVDC](https://support.huawei.com/enterprise/en/doc/EDOC1100382343/87d25189/chassis) | MPU 5–6 | LPU 1–4 |
| [NE40E-X8A DC](https://actfornet.com/ueditor/php/upload/file/20190108/1546893559640541.pdf#page=60) | SRU 9–10 | LPU 1–8 |

### รายการที่ตรวจรหัสกับคู่มือ Huawei

ชื่อการ์ดในตารางเปิดไปยังคู่มือผู้ผลิตหรือ Huawei Info-Finder เอกสาร M8/M14 ใช้ Hardware Description ฉบับ 04 วันที่ 30 เมษายน 2020 เอกสาร X ใช้ [NetEngine 8000 X Series Hardware Guide ฉบับ 06](https://www.scribd.com/document/754883363/NetEngine-8000-X-Hardware-Guide-PDF) ตาราง 3-95, 3-98 และ 3-263 เอกสาร NE40E ใช้ Hardware Description บท 9 บางลิงก์เป็นสำเนาบนเว็บไซต์ภายนอก เลขหน้า PDF นับจากไฟล์ที่ลิงก์ไว้

| รุ่น | รหัสการ์ด | BOM | หน้าที่และขอบเขตที่จำลอง |
| --- | --- | --- | --- |
| M8 | [CR8DIPU480C1](https://data.nag.wiki/Huawei/Datasheet/NE8000/M8_M14_Boards.pdf#page=27) | 03033GLB | IPU-480 เริ่ม V800R012C00 |
| M8 | [CR8DIPU1T2C1](https://data.nag.wiki/Huawei/Datasheet/NE8000/M8_M14_Boards.pdf#page=21) | 03033FXD | IPU-1T2 เริ่ม V800R011C10 |
| M14 | [CR8DIPU1T2C3](https://data.nag.wiki/Huawei/Datasheet/NE8000/M8_M14_Boards.pdf#page=15) | 03033GRW | IPU-1T2 เริ่ม V800R012C00 |
| M14 | [CR8D0IPU2TC1](https://data.nag.wiki/Huawei/Datasheet/NE8000/M8_M14_Boards.pdf#page=8) | 03033FPV | IPU-2T เริ่ม V800R012C00 |
| M8 และ M14 | [CR5D00LAXF91](https://data.nag.wiki/Huawei/Datasheet/NE8000/M8_M14_Boards.pdf#page=48) | 03033BLN | 10 × 1/10GE SFP+ |
| M8 และ M14 | [CR5D00E4XM25](https://data.nag.wiki/Huawei/Datasheet/NE8000/M8_M14_Boards.pdf#page=51) | 03033BLK | 4 × 10/25GE SFP28 |
| M8 และ M14 | [CR5D0E5XMF94](https://data.nag.wiki/Huawei/Datasheet/NE8000/M8_M14_Boards.pdf#page=55) | 03033GDR | 2 × 50GE หรือ 1 × 40/100GE ที่พอร์ต 0 |
| X4 | [CR8D0MPUA1C0](https://info.support.huawei.com/info-finder/search-center/en/enterprise/routers/netengine-8000-pid-252772223/hardwarecenter?keyword=03059123&productModel=CR8D0MPUA1C0#matchRelation) | 03059123 | MPUA1 มีพอร์ตจัดการและสัญญาณนาฬิกา |
| X4 | [CR8D00EENBC1](https://info.support.huawei.com/info-finder/search-center/en/enterprise/routers/netengine-8000-pid-252772223/hardwarecenter?keyword=03050BDG&productModel=CR8D00EENBC1#matchRelation) | 03050BDG | LPUI-2T-CM 20 × 100GE QSFP28 |
| X8A | [CR5D0SRUA870](https://actfornet.com/ueditor/php/upload/file/20190108/1546893559640541.pdf#page=238) | 03056097 | SRUA-480-A เริ่ม V800R006C20 |
| X8A | [CR5D00LEXF76](https://actfornet.com/ueditor/php/upload/file/20190108/1546893559640541.pdf#page=60) | 03056863 | LPUI-200 20 × 10GE SFP+ |
| X8A | [CR5D0E2NC75](https://actfornet.com/ueditor/php/upload/file/20190108/1546893559640541.pdf#page=60) | 03056865 | LPUI-200-L 2 × 100GE CFP |

- การ์ดควบคุมแสดงพอร์ตจัดการบนโมเดล รายการเดินสายใช้เฉพาะพอร์ตบริการของ PIC/LPU รุ่น F1A ใช้พอร์ตคงที่ตามคลังเดิม
- [ข้อกำหนด CR5D0E5XMF94](https://data.nag.wiki/Huawei/Datasheet/NE8000/M8_M14_Boards.pdf#page=57) อนุญาตให้ใช้พอร์ต 1 เมื่อพอร์ต 0 อยู่ในโหมด 50GE โปรแกรมแยกโหมดด้วยรหัสภายในที่ลงท้าย -40 และ -50 รหัสสั่งซื้อจริงใช้ CR5D0E5XMF94 เหมือนกัน โหมดแยกสายย่อยยังอยู่นอกขอบเขตการจำลอง
- ผังเดิมที่เคยใส่ IPU-480 ใน M14 เปิดดูได้พร้อมคำเตือน ถอดออกแล้วจะเลือกกลับเข้า M14 อีกไม่ได้ IPU-1T2 ของ M8 กับ M14 ใช้คนละรหัส ระบบตรวจรหัสกับรุ่นและประเภทสล็อตทุกครั้งที่เปลี่ยน
- ตู้, มุมมอง 360°, เมนูและ Bayface ใช้ไฟล์ผิวแผงเดียวกันสำหรับการ์ดที่ติดตั้งเอง ตำแหน่งหัวสายยึดจุดอ้างอิงเดียวกับช่องเสียบในโมเดล ส่วน Interface List เริ่มต้นยังคงภาพอ้างอิงและพอร์ตเดิม รูปทรงและตำแหน่งเป็นภาพจำลองตามคู่มือ ไม่ใช่ CAD สำหรับการผลิต
### ตรวจ SFU และเวอร์ชันบน X4

กดที่แชสซี เลือก Software Version และ BOM ของ SFU 1–8 ใช้ชุดเดียวกันทั้งแปดใบตามแผน 7+1 ค่าเริ่มต้นของผังใหม่และไฟล์เดิมที่ไม่มีชุดกำกับคือ 03059130 กับ V800R012C10SPC300 ปรับให้ตรงเครื่องจริงก่อนออกแบบ หากต้องการลดเวอร์ชันจนไม่รองรับการ์ดที่มีอยู่ ให้ย้ายสายและถอดการ์ดที่ขัดกันก่อน ระบบแจ้งสาเหตุและคงผังที่ผ่านการตรวจครั้งก่อน

ตรวจเมื่อ 15 ธ.ค. 2026 จาก Matched Parts ของ [CR8PBKP04AC0 · 02353CVY](https://info.support.huawei.com/info-finder/search-center/en/enterprise/routers/netengine-8000-pid-252772223/hardwarecenter?keyword=02353CVY&productModel=CR8PBKP04AC0#matchRelation) และหน้าจับคู่ของแต่ละ SFU [ตารางค้นหา](web/x4-compatibility.html) ครอบคลุม 5 MPU, 90 Fixed Board และ 9 Mother Flexible Board นับตาม BOM รวม 854 คู่ที่พบจาก 936 คู่ที่เป็นไปได้ เก็บข้อยกเว้นซอฟต์แวร์ของ 6 BOM แยกด้วย รุ่นลูกบนแผงแม่ต้องตรวจตามแผงแม่อีกขั้น

โปรไฟล์ที่ลากวางได้คือ MPUA1 ในสล็อต 5–6 กับ LPUI-2T-CM ในสล็อต 1–4 ตรวจคู่กับ 9 BOM ของ SFU บน 14 เวอร์ชันที่มีเลข SPC ชัดเจน ตารางอ้างอิงมีขอบเขตกว้างกว่าชุดที่สร้างโมเดลภาพและพอร์ตแล้ว ดู `web/x4-hardware.js` สำหรับเกณฑ์ของแต่ละคู่และ `web/x4-reference.json` สำหรับการค้นหา ซอฟต์แวร์ที่อยู่นอกตัวเลือกและ SFU แบบผสมยังไม่เปิดให้เลือก ตรวจ RTU ความจุรวม กำลังไฟ และโมดูลแสงกับเอกสารเครื่องจริงก่อนสั่งซื้อ

ตรวจพฤติกรรมด้วย `node scripts/verify-site-project.cjs`, `node scripts/verify-x4-cables.cjs` และโหมด `--touch` บนเซิร์ฟเวอร์ในเครื่องที่พอร์ต 8080

## ภาพอุปกรณ์และการตรวจสอบ

ทดสอบ 52 รุ่นทั้งสองด้านด้วย `scripts/verify-patch-plan.mjs` และ `scripts/compare-equipment.cjs` ชิ้นส่วนเฉพาะรุ่นอยู่ใน `equipment-parts.js` และ `equipment-profiles.js` ใช้ภาพแค็ตตาล็อกที่มีอยู่ เสริมจากเอกสารผู้ผลิตเท่าที่หาได้ เช่น [Cisco 2900 / 3900](https://www.cisco.com/c/en/us/td/docs/routers/access/2900/hardware/installation/guide/Hardware_Installation_Guide/Overview.html), [APC](https://iportal.se.com/Contents/docs/UPS-JLAE-7DZLEC_R6_EN.PDF#page=4), [APRESIA](https://www.apresia.jp/products/ent/support/docs/Hardware_manual_for_Apresia13000_Series_TD61-4588N.pdf#page=85) และ [Telco Systems](https://www.telco.com/wp-content/uploads/2024/06/T-Marc300_datasheet_A4.pdf#page=2) พื้นที่ที่ไม่มีภาพครบทุกมุมใช้รูปทรงประมาณจากตระกูลเดียวกัน โมเดลสำหรับออกแบบภาพรวมและระยะโดยประมาณ ไม่ใช่ CAD ที่รับรองโดยผู้ผลิต

## รอบปรับอุปกรณ์และ Power planning

เลือกตู้จากเมนูมุมมอง Rack แล้วกดปุ่ม ⚡ Power ที่ขอบขวาล่างเพื่อดูรายงาน กดอีกครั้งหรือ Esc เพื่อพับ ปุ่มอยู่ในกรอบ 3D โดยไม่อิงพิกัดกล้อง เมื่อเปิดแถบรายละเอียด Rack จะใช้รายงานที่มีอยู่ในแถบนั้นแทน ป้ายเตือนรายอุปกรณ์ยังแสดงที่ตำแหน่ง U

ตารางต่อไปนี้แสดงตัวอย่างหกรุ่นที่มีภาพอ้างอิงหลายมุม คลิกรุ่นเพื่อดูแบบหมุนได้เมื่อเซิร์ฟเวอร์ทำงาน

| รุ่น | รายละเอียดและที่มา |
| --- | --- |
| [Cisco C1121-8PLTEP](http://127.0.0.1:8080/?room=datacenter&layout=empty&device=cisco-c1121-8pltep&face=rear) | [คู่มือ Cisco รูป 15 และภาพแผงหน้าในตระกูล 1100](<https://www.cisco.com/c/dam/en/us/td/docs/routers/access/1100/hardware/installation/guide/Localization/b-cisco-1100-series-hig_es_ES.pdf#page=17>) ช่อง I/O อยู่ด้านหลัง รวมถึง RJ45, SFP, USB, ขั้วไฟ และโมดูล LTE |
| [Cisco ASR 1001-X](http://127.0.0.1:8080/?room=datacenter&layout=empty&device=cisco-asr-1001-x&face=rear) | [ภาพหน้า](<https://www.cisco.com/c/en/us/td/docs/routers/asr1000/install/guide/1001-x/asr1hig-book/router_overview.pdf#page=2>) และ [ภาพหลัง](<https://www.cisco.com/c/en/us/td/docs/routers/asr1000/install/guide/1001-x/asr1hig-book/router_overview.pdf#page=4>) พอร์ต 8 ช่องในตัว พัดลมกลาง 4 ตัว PSU แบบ AC สองฝั่ง |
| [FortiGate 100F](http://127.0.0.1:8080/?room=datacenter&layout=empty&device=fortinet-fortigate-100f&face=front) | [แผนผังหน้าและหลัง 100F/101F](<https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/zh_cn/fortigate-100f-series.pdf#page=3>) RJ45 ช่องไฟเบอร์ ช่องไฟสองด้านและตะแกรงหลัง |
| [Huawei S6730-H24X6C](http://127.0.0.1:8080/?room=datacenter&layout=empty&device=huawei-s6730-h24x6c&face=rear) | [ภาพสินค้าและโมดูลพัดลม](<https://e.huawei.com/marketingcloud/pep/asset/20000001/Material/4e6910a3ca27403b8220d34cebbb67e1/M3T1A590N1155534443580604607/Huawei%20CloudEngine%20S6730-H%20Series%2010GE%20Switches%20Datasheet.pdf#page=2>) 24 SFP+ และ 6 QSFP28 แผงหลังแสดงช่อง PSU ที่ยังไม่ได้ใส่โมดูลตามภาพเดิมในคลัง |
| [Huawei NetEngine 8000 M8](http://127.0.0.1:8080/?room=datacenter&layout=empty&device=huawei-ne8000-m8&face=front) | [ภาพหน้า DC](<https://info.support.huawei.com/info-finder/imagelib/getImgByNames4web?package_name=en_NetEngine_8000_M8_DC_pic.zip&picture_name=front_NetEngine_8000_M8_DC.png>) [ภาพหลัง](<https://info.support.huawei.com/info-finder/imagelib/getImgByNames4web?package_name=en_NetEngine_8000_M8_DC_pic.zip&picture_name=rear_NetEngine_8000_M8.png>) ขอบการ์ด ช่องพอร์ต ชุดพัดลมด้านขวา และฝาหลังทึบ |
| [Huawei NE40E-X8A](http://127.0.0.1:8080/?room=datacenter&layout=empty&device=huawei-ne40e-x8a&face=perspective) | [ภาพมุมซ้ายจาก Huawei](<https://info.support.huawei.com/info-finder/imagelib/getImgByNames4web?package_name=NE40E-X8A_pic.zip&picture_name=front_left_NE40E-X8A.png>) ฝาครอบช่องลมสองระดับ การ์ด มือจับ และตัวจัดสาย ส่วนด้านหลังอิงภาพในคลังที่อ้างถึง [คู่มือภาพ 1-22](https://www.manualslib.com/manual/1963081/Huawei-Ne40e.html?page=103) |

ชิ้นส่วนเพิ่มเติมใช้ Three.js InstancedMesh ภาพคู่มือเป็นข้อมูลอ้างอิง ใช้รายละเอียดเต็มใน Device Viewer และเน้นรายละเอียดในตู้ที่เลือกหรืออยู่ใกล้กล้อง

ไฟล์ที่เพิ่มหรือแก้ในรอบนี้อยู่ใน `src/datacenter/equipment-parts.js`, `device-model.js`, `scene.js`, `entry.js`, `viewer-ui.js`, `web/index.html` และ `web/campus-menu.css` ใช้ `node scripts/compare-equipment.cjs before` บนซอร์สก่อนรอบอุปกรณ์ และ `node scripts/verify-equipment-ui.cjs before` บนเว็บก่อนแก้ จากนั้นทำซ้ำด้วย `after` บนเวอร์ชันใหม่และรัน `node scripts/report-equipment.cjs` จากโฟลเดอร์ที่มีผลทั้งสองชุด ภาพเปรียบเทียบใช้ไฟและกล้องเดียวกันทุกคู่ในฉากทดสอบและเรียกตัวสร้างโมเดลเดียวกับ Device Viewer

ชุดปรับปรุงสำหรับซอร์สฐาน `3b6d0fd` ใช้ JavaScript, Three.js, WebGLRenderer และ esbuild ตามชุดเดิม หากใช้ ZIP ให้วางไฟล์ตามโครงสร้างในสำเนาของซอร์สฐานที่ไม่มีงานค้าง ตรวจความต่างก่อนรวมกับงานที่แก้เอง จากรากโปรเจกต์ใช้ Node.js 24

```powershell
npm ci
node scripts/build-datacenter.mjs
npm run local
```

- [เริ่มเดินในห้องตู้เปล่า](http://127.0.0.1:8080/?room=datacenter&layout=empty&view=aisle)
- [เลือกตู้และจัดวางอุปกรณ์](http://127.0.0.1:8080/?room=datacenter&layout=empty)
- [ดูอุปกรณ์ตัวอย่าง](http://127.0.0.1:8080/?room=datacenter&layout=demo&samples=1&view=aisle)

ผังใหม่เริ่มด้วยตู้เปล่า 24 ตู้ การบันทึกอัตโนมัติแยกผัง empty, demo และงานเดิมในเบราว์เซอร์ แต่ละลิงก์จะเปิดงานล่าสุดของผังนั้น เลือก **มุมมอง Rack** เพื่อเลือกตู้ ดูหน้าและหลัง เปิด Device Library หรือถอดอุปกรณ์ทุกตู้เมื่อยืนยัน มี Undo/Redo ภายในเซสชัน การฝังใน Bayface ยังรับข้อมูลจากโครงการและปิดปุ่มล้างทุกตู้

## ไฟล์ที่แก้และเพิ่ม

| ไฟล์ | หน้าที่ |
| --- | --- |
| src/datacenter/scene.js | ประกอบห้อง จัดกลุ่มชิ้นส่วนซ้ำ แยกอุปกรณ์และชั้นแสดงผลตามตู้ คืนทรัพยากร |
| src/datacenter/hall-finishes.js | พื้นยก เงาสัมผัส แสงสะท้อน ฝ้า โคม ช่องลม ผนัง กระจก ป้าย |
| src/datacenter/cabinet-finish.js | โครงตู้เปิด รางหน้าและหลัง เลข U และรูยึด สกรู ชุดยึดมาตรฐาน แผงตัวอย่าง |
| src/datacenter/device-model.js | ประมาณความลึกพื้นผิวจากภาพหน้าและหลังสำหรับตู้ใกล้หรือที่เลือก แบ่งใช้ geometry ตามภาพและขนาด |
| src/datacenter/epoch.js, future-city.js | เอฟเฟกต์ข้ามเวลา โมเดล Tokyo และสภาพแวดล้อมโถงอุปกรณ์ |
| src/datacenter/site.js, room-map.js | แผนที่และการสลับห้อง |
| src/datacenter/entry.js, simulator-editor.js | ลิงก์เปิดห้อง ทางลัดเดินชม เลือกตู้ ล้างอุปกรณ์ แยกการบันทึก |
| web/index.html, web/campus-menu.css | เมนูเฉพาะ Datacenter และการจัดตำแหน่งบนจอเล็ก |
| web/assets/datacenter/ | alloy.webp, glass-light.webp, floor-normal.webp, floor-roughness.jpg และ CREDITS.md |
| scripts/prepare-hall-materials.mjs | เตรียมวัสดุจากสำเนา Tokyo Platform โดยระบุพาธของโปรเจกต์เป็นอาร์กิวเมนต์แรก ไฟล์พร้อมใช้รวมมาแล้ว |
| scripts/compare-datacenter.cjs, report-datacenter.cjs | ถ่ายภาพ เก็บค่าประสิทธิภาพ และสร้างหน้าเปรียบเทียบ |
| scripts/verify-datacenter-design.cjs, verify-selected-light-layout.mjs, verify-selected-lights.cjs | ทดสอบการจัดตู้และการแบ่งห้อง |
| scripts/verify-epoch.cjs, verify-patching.cjs | การเปลี่ยนยุค การเดินสายและป้าย |

ไฟล์ bundle ของเว็บและ dc-chunks สร้างใหม่ด้วยคำสั่ง build ข้างต้น ไม่มีการเปลี่ยนข้อมูลพอร์ตหรือใบอนุญาตของอุปกรณ์

## ที่มาและขอบเขต

[เครดิตวัสดุและผู้ผลิต](web/assets/datacenter/CREDITS.md) ระบุที่มาของแผนที่พื้นผิว CC0 จำนวน 9 ไฟล์กับ HDRI อีก 2 ไฟล์จากชุด Tokyo Platform รวมเป็นวัสดุสำหรับเว็บ 110,556 ไบต์ ส่วนแสงเงาในห้องคำนวณตามตำแหน่งตู้และโคมของห้องนี้เอง ไม่ใช้แผนที่แสงของสถานี

ภาพด้านหน้าและหลังใช้ของเดิมในแค็ตตาล็อก ความนูนเป็นค่าประมาณจากภาพ ชุดยึดทั่วไปจำลองตามขนาดตัวเครื่อง รายละเอียดเหล่านี้ใช้สำหรับแสดงผลเท่านั้น ใช้ข้อมูลผู้ผลิตเมื่อต้องการตำแหน่งพอร์ตจริง อุปกรณ์ทั่วไปและส่วนที่ไม่มีภาพอ้างอิงยังเป็นแบบจำลอง

## ผลวัดบนพีซีในรอบพัฒนาห้องก่อนเพิ่มระบบสายและการ์ด

Edge headless บน RTX 5070 โปรไฟล์ Balanced จอ 1440 × 960 พื้นที่เรนเดอร์ระหว่างเดิน 1410 × 878 พิกเซล DPR 1 สเกลจริง 1× วัดตามทางเดินเดิม 240 เฟรมหลังโหลดข้อมูลและออกจากหน้าต่างตรวจอุปกรณ์ ผลเปลี่ยนได้ตามภาระเครื่อง

| ระหว่างเดิน | ก่อน | หลังใส่อุปกรณ์เดิม | หลังตู้เปล่า |
| --- | ---: | ---: | ---: |
| FPS เฉลี่ย | 112.71 | 175.23 | 175.11 |
| เวลาเฉลี่ยต่อเฟรม (ms) | 8.87 | 5.71 | 5.71 |
| เวลา P95 (ms) | 13.50 | 6.20 | 6.00 |
| Draw calls เฉลี่ย | 3,535 | 432 | 88 |
| Triangles เฉลี่ย | 149,405 | 120,037 | 46,769 |

จำลองจอสัมผัสใน Edge บนพีซีที่ 390 × 844, 844 × 390, 820 × 1180 และ 1180 × 820 พิกเซล DPR 2 สเกลเรนเดอร์จริง 1× ภาพรวมและทางเดินใช้ตำแหน่งกล้อง การหมุน FOV และความละเอียดเท่ากันในแต่ละคู่ ยังไม่ได้วัด FPS หรือการใช้หน่วยความจำบน iPhone หรือ iPad จริง

## ทดสอบซ้ำ

เปิดเซิร์ฟเวอร์ในอีกหน้าต่างแล้วรันจากรากโปรเจกต์ สคริปต์เบราว์เซอร์ใช้ Playwright กับ Edge ในโปรไฟล์แยก

```powershell
npm test
node scripts/verify-epoch.cjs
node scripts/verify-patching.cjs
node scripts/verify-equipment-ui.cjs
node scripts/verify-rack-surfaces.cjs release
node scripts/compare-equipment.cjs release
node scripts/verify-datacenter-design.cjs
node scripts/compare-datacenter.cjs after
node scripts/compare-datacenter.cjs empty --empty
node scripts/compare-datacenter.cjs mobile-after --touch
node scripts/compare-datacenter.cjs mobile-empty --touch --empty
```

หากต้องการสร้างรายงานใหม่ ใช้สคริปต์ compare-datacenter.cjs กับเว็บฐานก่อนแก้ในสำเนาแยก โดยระบุชื่อชุดภาพ `baseline` และ `mobile-before --touch` เก็บทั้งสองโฟลเดอร์ไว้ข้างชุดภาพหลังแก้ใน `artifacts/datacenter/` จากนั้นรัน `node scripts/report-datacenter.cjs` เพื่อสร้าง gallery.html ภาพคู่ และ measurements.json
