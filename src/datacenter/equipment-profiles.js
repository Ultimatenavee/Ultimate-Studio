// Each profile traces the current face artwork, using a 600-wide reference
// and vertical percentages. Slot and connector locations are visual only.
export const profiles={
 'cisco-1941':isr19, 'cisco-2911-k9':isr29, 'cisco-3925e':isr39, 'cisco-3945e':isr39,
 'cisco-3925':p=>isr39(p,true), 'cisco-3945':p=>isr39(p,true),
 'cisco-asr-1001':asr, 'cisco-isr-4331':isr43, 'cisco-isr-4431':isr44,
 'huawei-ar5710-s8t2x':ar, 'huawei-ar5710-s8t2x-lte4ea':ar,
 'alcatel-os6450-10':omni, 'huawei-s5735-l8t4x-a1':edge,'huawei-s5735-l8t4x-qa-v2':edge,
 'huawei-s5731-s48t4x':s5731,'telco-t-marc-280':tmarc,'telco-t-marc-340':tmarc,'telco-t-marc-380':tmarc,
 'huawei-ne8000-f1a':f1,'huawei-ne8000-m14':m14,'huawei-ne8000-x4':x4,
 'huawei-s5720-12tp-li-ac':edge,'huawei-s5720-36c-ei-28s-ac':s5720,
 'huawei-s5720-52x-si-ac':s5720,'huawei-s5732-h24s6q':s5732,
 'huawei-s6720-30c-ei-24s-ac':s6720,'huawei-s5335-s32st4x':s5335,
 'hitachi-apresia13200-48x-psr3':apresia,'hitachi-apresia13200-52gt-psr2':apresia,'hitachi-apresia15000-32xl-psr2':apresia,
 'odf-commscope-760241650':patch,'odf-commscope-fms1u-sc24':patch,
 'ac-apc-ap9565':pdu,'ac-apc-smt1500rmi2u':ups,
 'dc-vertiv-netsure211-1u':rectifier,'dc-vertiv-netsure211-2u':rectifier
};
function isr19({rear,slats,row,plate,inlet,bolt}){
 slats(22,573,51,86,6);slats(183,573,32,44,2);
 rear();inlet(245,33,28,20);
 for(const x of [108,245,382])plate(x,69,135,24,0x808b91);
 for(const [x,y] of [[476,65],[476,82],[512,82],[558,63]])row(x,y);
 for(const y of [76,86])row(558,y,1,0,'usb');
 row(427,87,1,0,'usb',7,4);
 for(const x of [23,581])bolt(x,51);
}
function isr29({rear,row,plate,inlet,slats,vent,bolt}){
 inlet(139,81,20,14);plate(348,81,91,26);slats(9,590,25,62,10);
 rear();
 for(const x of [70,178,286,395]){plate(x,29,104,17);vent(x,31,75,9,4.3);}
 vent(144,74,238,38,5.4);row(465,24,2,31);row(465,40,2,31);
 row(530,25,1,0);row(530,36,1,0,'usb');row(530,43,1,0,'usb');bolt(278,73);bolt(565,72);
}
function isr39({rear,row,plate,inlet,slats,vent,bar},classic=false){
 slats(6,594,23,64,11,0x254758);
 for(const x of [178,456]){plate(x,81,83,26,0x223039);inlet(x,81,25,20);}
 rear();
 if(classic){
  for(const x of [72,181,290,399])plate(x,12,108,16,0x838b90);
  for(const x of [154,434])for(const y of [50,82])plate(x,y,274,30.7,0x848e96);
  for(const y of [11.5,23]){
   row(478,y);row(510,y,1,0,'sfp');row(536,y);
  }
  row(568,11.5);row(568,22,1,0,'usb');row(568,28,1,0,'usb');
  row(377,25,1,0,'usb',7,4);
  bar(300,33.3,589,.8,0x292e35);
  return;
 }
 for(const x of [72,178,284])plate(x,12,105,16,0x838b90);
 for(const x of [154,434])for(const y of [50,82])plate(x,y,274,30.7,0x848e96);
 for(const y of [11.6,22.6]){
  row(425,y);row(458,y,1,0,'sfp');row(491,y,2,35);
 }
 row(553,18,2,17,'vusb');row(382,24,1,0,'usb',7,4);
 bar(300,33.3,589,.8,0x292e35);
}
function asr({row,plate,rear,inlet,vent,bolt}){
 row(126,69,3,21);row(252,72,4,28.5,'sfp');plate(472,36,206,35);
 rear();vent(205,46,377,55,5.9);
 for(const x of [434,524]){plate(x,50,84,86);inlet(x,44,29,20);bolt(x-34,18);}
}
function isr43({row,inlet,vent,plate,rear}){
 row(58,28,1);row(58,60,1);row(86,34,1);row(86,57,1,0,'sfp');inlet(539,47,29,20);
 for(const x of [205,452])vent(x,49,x===205?167:94,76,8);
 rear();row(21,37,2,27,'sfp');row(21,69,2,27);
 for(const x of [122,246]){plate(x,45,119,64);vent(x,45,91,47,4.8);}
 plate(442,49,258,86);vent(442,49,222,72,6.4);
}
function isr44({row,inlet,plate,rear,fan,vent}){
 for(const x of [39,481]){plate(x+44,50,146,89,0x41505b);fan(x,50,30);inlet(x+92,50,21,15);}
 vent(334,50,182,76,8.3);rear();
 for(const x of [25,68,96,134,158,195]){row(x,38,1,0,x===25||x===195?'rj':'sfp');row(x,68,1);}
 for(const x of [278,401,523]){plate(x,48,118,68);vent(x,40,89,42,4.65);}
}
function ar({id,row,rear,inlet,bolt,vent,jack}){
 const lte=id.includes('lte');
 row(69,66,4,28,'sfp');for(const y of [31,63])row(193,y,4,28);
 for(let k=0;k<5;k++)row((lte?358:370)+k*(lte?35:38),lte?66:61,1,0,k%2?'sfp':'rj');
 row(lte?524:548,59,1,0,'vusb');vent(108,23,84,28,3.1);vent(lte?435:457,23,86,24,3.1);
 if(lte)for(const x of [509,552])jack(x,29,8);
 rear();inlet(52,46,24,18);for(const x of [31,220,394,568])bolt(x,84);
}
function omni({row,rear,inlet,bolt,jack}){
 for(const y of [42,74])row(68,y,4,38);
 row(283,73,2,41);row(231,77,1,0,'sfp');row(375,77,3,47,'sfp');row(521,56,1);row(521,78,1,0,'usb');
 rear();inlet(84,53,26,26);bolt(31,47);for(const x of [542,581])jack(x,24,7);
}
function edge({id,row,vent,rear,inlet,bolt}){
 const li=id.includes('5720'),qa=id.includes('qa');
 for(const y of [li?39:32,li?72:65])row(qa?50:69,y,4,li?38:32);
 if(li){
  row(223,39,1);row(223,72,1);row(269,74,4,44,'sfp');row(451,75,1);
 }else{
  row(qa?348:273,qa?72:65,4,qa?52:47,'sfp');row(qa?552:476,qa?68:58,1);
  if(!qa)row(510,61,1,0,'vusb');
 }
 rear();inlet(li?125:qa?124:135,li?49:44,25,19);
 if(qa||li)vent(385,43,355,57,li?3.9:3.2);
 bolt(qa?38:42,23);
}
function s5731({row,rear,tray,blank}){
 for(const y of [46,74]){
  for(const x of [39,159,281,399])row(x,y,6,18.6,'rj',13.4,10.9);
  row(520,y,2,19,'sfp',13,10);row(564,y,1);
 }
 rear();for(const x of [246,303])tray(x,41);for(const x of [399,525])blank(x);
}
function f1({row,rear,tray,inlet,plate}){
 for(const x of [18,254])for(const y of [35,65])row(x,y,12,19.6,'sfp',13.97,11.5);
 for(const y of [35,65]){
  row(496,y,4,27,'sfp',18.5,12);
 }
 rear();for(const y of [35,67]){row(40,y,1);row(65,y,2,20,'sfp');}
 for(const x of [133,190,246,305])tray(x,40,0x2f83ae);
 for(const x of [439,568]){plate(x-32,50,120,90);inlet(x,55,16,21);}
}
function m14({row,plate,bar,rear,bolt,handle,vendorFace}){
 if(!vendorFace){
 for(const dx of [0,240]){
  for(const y of [15,85])row(113+dx,y,4,35,'sfp',14,11);
  for(const y of [24,94])row(74+dx,y,10,18,'sfp',13,10.5);
  for(const y of [5,14,24,34,76,85,94])plate(149+dx,y,239,8.6);
 }
 for(const y of [45,62]){row(354,y,2,20);row(395,y,1,0,'sfp');row(458,y,1,0,'usb');}
 handle(540,49,51);
 }
 rear();for(const x of [101,332,562])for(const y of [5,95])bolt(x,y);
 for(const x of [26,572])bar(x,50,3,96);
}
function x4({row,plate,bar,rear,handle,fan,inlet,bolt,vendorFace}){
 if(!vendorFace){
 for(let j=0;j<18;j++)bar(24+j*31.9,15,2,27,0x7c8688);
 for(const dx of [0,268]){
  plate(166+dx,35,263,10);
  for(const y of [34.3,37.5]){row(dx+96,y,2,19,'sfp',13,10);row(dx+142,y,4,19,'rj',13,10);}
 }
 for(const y of [50,75])for(const x of [165,432])plate(x,y,264,12);
 for(const y of [72,75.5,79])row(322,y,12,18,'sfp',12.7,10);
 }
 rear();for(let j=0;j<12;j++)inlet(69+j*41.53,8.8,22,27);
 for(const x of [125,284,444]){
  plate(x,56.2,156,82,0x354450);
  for(const y of [45,72])fan(x,y,105);
  for(const off of [-57,57])for(const y of [20,94])bolt(x+off,y);
  for(const y of [27,94])handle(x,y,78,true);
 }
}
function s5720({id,row,rear,fan,plate,inlet,handle}){
 const copper=id.includes('52x');
 if(copper){
  for(const y of [37,68])for(const x of [46,162,277,392])row(x,y,6,17.8,'rj',12.9,11.1);
  for(const y of [30,70])row(510,y,2,49,'sfp');
 }else{
  for(const y of [34,63]){for(const x of [45,175])row(x,y,6,21,'sfp');row(307,y,2,21,'sfp');row(355,y,2,20);row(506,y,1);}
  row(406,68,4,21.6,'sfp');row(531,58,1,0,'vusb');
 }
 rear();inlet(562,49,24,29);handle(480,50,30);
 if(!copper){for(const x of [223,277])fan(x,50,28);plate(115,50,136,91);plate(390,50,134,91);}
 else plate(162,50,310,92);
}
function s5732({row,rear,tray,blank}){
 for(const y of [34,69]){row(19,y,12,21.2,'sfp');row(485,y,3,43,'sfp',23,13);}
 rear();for(const x of [140,197,252,307])tray(x,40);
 for(const x of [397,524])blank(x);
}
function s6720({row,rear,fan,inlet,plate}){
 for(const y of [33,68]){for(const x of [43,175])row(x,y,6,21,'sfp');row(517,y,1,0,'sfp',22,13);row(553,y,1);}
 row(580,62,1,0,'vusb');rear();
 for(const x of [222,277])fan(x,50,28);plate(113,50,139,90);plate(389,50,136,90);inlet(565,51,22,25);
}
function s5335({bar,row,rear,inlet,plate,vent,handle}){
 bar(177,52,262,80,0x15191d);
 for(const y of [36,70]){row(58,y,12,21.5,'sfp');row(328,y,4,24.5);}
 row(435,70,4,28.5,'sfp');row(553,69,1);row(581,69,1,0,'vusb');
 rear();vent(210,51,226,89,2.7);
 for(const x of [433,565]){plate(x-29,50,128,94);inlet(x,50,28,21);handle(x-31,70,48,true);}
}
function apresia({id,row,vent,blank,rear,bolt,bar}){
 const fiber=id.includes('15000'),tg=id.includes('52gt');
 if(fiber){
  for(const y of [34,68]){
   for(const x of [56,126,196])row(x,y,4,16.6,'sfp',11.8,10.9);
   for(const x of [332,415])row(x,y,2,18,'sfp',12,11);
  }
  row(470,63,2,34,'sfp',20,11);row(539,64,1);row(567,66,1,0,'vusb');
  for(const x of [288,383])vent(x,52,40,69,4);
 }else{
  for(const y of [34,69]){
   for(const x of (tg?[71,226,381]:[67,225,384]))row(x,y,8,tg?18.3:18,'rj',12.8,11.4);
   row(tg?537:540,y,2,20,'sfp',14,12);
  }
  row(46,67,1,0,'rj',12,10);
 }
 rear();for(const x of [159,440])blank(x,true);for(const x of [20,301,579])bolt(x,27);
}
function patch({id,bar,row,rear,jack,bolt}){
 const green=id.includes('fms');
 if(green)row(65,52,24,20.4,'sc',12,13);
 else for(let j=0;j<24;j++)row(73+j*19.7,55,1,0,j<12?'lc':'cap',11,19);
 rear();for(const x of green?[260,340]:[59,111,504,548])jack(x,52,green?30:28,true);
 for(const x of [16,584])bolt(x,50);
}
function pdu({row,rear,bolt,bar}){
 bar(300,50,591,96,0x20262b);row(175,51,6,55,'out',28,28);
 for(const x of [12,588])bolt(x,24);
 rear();row(49,51,6,51,'out',31,28);bar(421,51,4,25,0x1d2228);
}
function ups({slats,bar,plate,fan,rear,row,inlet}){
 slats(46,429,19,80,8,0x191f25);plate(501,50,87,72,0x37424b);
 bar(500,50,55,17,0x12202a);
 rear();inlet(224,53,29,23);row(304,53,4,33,'out',20.5,29);
 plate(96,30,168,40);fan(504,51,67);
}
function rectifier({id,plate,fan,rear,inlet,bar,vent}){
 const one=id.endsWith('-1u');
 for(const y of one?[50]:[25,75])for(const x of [74,206]){plate(x,y,127,one?92:45);fan(x-15,y,28);}
 plate(327,50,99,92);bar(322,one?41:28,44,one?38:30,0x85944e);
 rear();vent(126,one?37:22,197,one?44:24,6);
 for(const x of [440,537])inlet(x,one?36:72,23,18);
}

function tmarc({id,row,jack,rear,inlet}){
 if(id.endsWith('280')){
  row(87,58);row(230,59,1,0,'sfp');row(293,56,2,43);
  row(400,59,1,0,'sfp');row(452,56);jack(512,58,9);
  rear();jack(60,45,8);return;
 }
 row(41,65);
 for(const [x,count] of [[133,2],[245,4],...(id.endsWith('380')?[[414,4]]:[])]){
  row(x,27,count,38,'sfp',14.3,9.6);row(x,63,count,38);
 }
 rear();inlet(487,49,25,21);
}
