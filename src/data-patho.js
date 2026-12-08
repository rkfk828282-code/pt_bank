/* ===== 병리학 — 인체병리학 one point lesson (기말, 9~13주차) =====
   출처: 사용자 제공 PDF "인체병리학_one_point_lesson_기말.pdf"
   src: pa9 = Chapter 09 종양, pa12 = Chap 12 심장혈관계통, pa17 = Chap 17 신경계 질환 */
(function(){
const SJ="병리학", n={};
const id=(s,t)=>{const k=s+t;n[k]=(n[k]||0)+1;return s+"-"+t+"-"+n[k]};
// 병리학은 단답형(주관식)·서술형만 (사용자 요청, 2026-12-08)
// S: ans = 정답 후보 배열. 후보 안을 쉼표로 나누면 모든 항목이 들어가야 정답. model = 정답 표시 문구
const S=(src,unit,q,ans,exp,model)=>QUESTIONS.push({id:id(src,"s"),subj:SJ,src,unit,type:"short",q,opts:[],ans:[].concat(ans),model:model||[].concat(ans)[0],exp});
const E=(src,unit,q,keys,model)=>QUESTIONS.push({id:id(src,"e"),subj:SJ,src,unit,type:"essay",q,opts:[],keys,model,exp:""});
const K=(src,unit,term,def)=>KEYWORDS.push({id:id(src,"k"),subj:SJ,src,unit,term,def});
const L=(week,no,src,unit,title,items)=>LESSONS.push({id:"pa-w"+week+"-"+no,subj:SJ,week,no,src,unit,title,items});

/* ======================= Chapter 09. 종양 ======================= */


/* ---------- 단답형(주관식) ---------- */
S("pa9","종양의 정의·종류","종양(neoplasm)은 neos와 plasm의 합성어다. 각각의 뜻을 쓰시오.",["새롭게,만들어진","새로운,만들어진","new,formation"],"Neoplasm = new + formation.","neos = 새롭게(new), plasm = 만들어진 것(formation)");
S("pa9","종양의 정의·종류","전이가 되지 않으며 발생모세포와 유사한 형태·구조를 가지는 종양은?",["양성종양","양성","benign"],"예: adenoma, papilloma, polyp, -oma.","양성종양(benign tumor)");
S("pa9","종양의 정의·종류","형성 후 다른 조직으로 전이되는 종양은?",["악성종양","악성","malignant","암","cancer"],"악성종양 = cancers(암).","악성종양(malignant tumor)");
S("pa9","종양의 정의·종류","중간엽조직(mesenchymal tissue)에서 기원한 악성종양을 무엇이라 하는가?",["sarcoma","육종"],"비상피성조직(근육, 뼈, 혈액)에 생긴 악성종양. 예: myosarcoma.","sarcoma(육종)");
S("pa9","종양의 정의·종류","상피세포(epithelial cell)에서 기원한 악성종양을 무엇이라 하는가?",["carcinoma","암종"],"상피조직(표피, 피부, 점막, 소화기계, 비뇨기계 등)에 생긴 악성종양. 예: adenocarcinoma.","carcinoma(암종)");
S("pa9","종양의 정의·종류","sarcoma가 생기는 비상피성조직의 예 3가지를 쓰시오.",["근육,뼈,혈액","근육,골,혈액"],"sarcoma = 중간엽조직 기원.","근육, 뼈, 혈액");
S("pa9","양성 vs 악성","양성종양은 팽창되며 커지고 무엇이 잘 형성되는가?",["피막","capsule"],"악성은 피막형성이 확실하지 않으며 침윤성으로 성장한다.","피막");
S("pa9","양성 vs 악성","피막형성이 확실하지 않은 악성종양의 성장양상(mode of growth)은?",["침윤성","침윤"],"양성: 팽창성 + 피막 / 악성: 침윤성.","침윤성 성장");
S("pa9","양성 vs 악성","충분한 수술적 제거 후에도 재발하는 것은 양성종양과 악성종양 중 어느 것인가?",["악성","악성종양","malignant"],"양성은 특이한 경우를 제외하고 재발하지 않는다.","악성종양");
S("pa9","양성 vs 악성","악성종양에서 영양물질이 많이 필요해 동반되는 전신증상 2가지를 쓰시오.",["전신쇠약,체중감소"],"악성종양은 성장이 빨라 영양물질이 많이 필요하다. 양성은 전신 영향이 경미하다.","전신쇠약, 체중감소");
S("pa9","분류·명명","양성종양은 구성 세포 이름 뒤에 어떤 접미사를 붙여 명명하는가?",["oma","종"],"예: 근종(myoma), 골종(osteoma).","-종(-oma)");
S("pa9","분류·명명","-oma로 끝나지만 양성종양 명명 규칙의 예외인 종양 2가지를 쓰시오.",["melanoma,hepatoma"],"이 둘은 이름은 -oma지만 악성이다.","melanoma, hepatoma");
S("pa9","분류·명명","양성 상피성종양 2가지를 쓰시오.",["샘종,유두종","선종,유두종","adenoma,papilloma"],"양성 간엽성종양은 근종, 골종, 연골종.","샘종(선종, adenoma), 유두종(papilloma)");
S("pa9","분류·명명","양성 간엽성종양 3가지를 쓰시오.",["근종,골종,연골종","myoma,osteoma,chondroma"],"양성 상피성종양은 샘종, 유두종.","근종(myoma), 골종(osteoma), 연골종(chondroma)");
S("pa9","분류·명명","osteosarcoma의 우리말 이름은?",["골육종"],"악성 간엽성종양(육종): 육종, 골육종, 지방육종.","골육종");
S("pa9","분류·명명","squamous cell carcinoma의 우리말 이름은?",["편평상피암종","편평세포암"],"악성 상피성종양(암종): 편평상피암종, 샘암종, 위암, 간암, 폐암.","편평상피암종");
S("pa9","TNM 병기","TNM 병기에서 림프절 전이 여부를 나타내는 기호는?",["N","N stage","N병기","lymph node"],"T: 종양 크기·범위·주위조직 침범 / N: 림프절 / M: 원격전이.","N (lymph node status)");
S("pa9","TNM 병기","TNM 병기에서 원격전이 여부를 나타내는 기호는?",["M","M stage","M병기","distant metastasis"],"M0: 원격전이 없음, M1: 원격전이 있음.","M (distant metastasis)");
S("pa9","TNM 병기","T stage는 몇 기부터 몇 기까지로 구분하는가?",["1~4기","1~4","1기~4기","1기부터4기"],"N stage는 0~3기, M stage는 있음/없음(0/1).","1기~4기");
S("pa9","TNM 병기","N stage는 몇 기부터 몇 기까지로 구분하는가?",["0~3기","0~3","0기~3기","0기부터3기"],"T stage는 1~4기.","0기~3기");
S("pa9","TNM 병기","TNM 표에서 T2에 해당하는 종양의 크기는?",["2~5cm","2~5"],"T3: T2보다 크나 장기 내 국한, T4: 주변 조직과 유착·침윤.","2~5cm 정도");
S("pa9","TNM 병기","주변 조직과 유착 및 침윤한 상태에 해당하는 T 병기는?",["T4"],"T2: 2~5cm, T3: T2보다 크나 장기 내 국한.","T4");
S("pa9","TNM 병기","TNM 병기 분류표에서 M1(원격전이 있음)이면 몇 기인가?",["4기","4"],"M1은 T·N과 관계없이 4기.","4기");
/* ---------- 서술형 ---------- */
E("pa9","양성 vs 악성","양성종양과 악성종양의 특성을 5가지 항목(성장속도, 성장양상, 전이, 재발, 전신상태)으로 비교하여 서술하시오.",["느리","멈","팽창","피막","침윤","전이","재발","전신쇠약","체중감소"],"1. 성장속도: 양성은 느리게 자라다 일정 크기에서 멈춤 / 악성은 빨리 자라며 정지 없이 계속.\n2. 성장양상: 양성은 팽창되며 커지고 피막이 잘 형성 / 악성은 피막형성이 불확실하고 침윤성 성장.\n3. 전이: 양성은 전이 없음 / 악성은 전이.\n4. 재발: 양성은 특이한 경우 제외하고 재발 없음 / 악성은 충분한 수술적 제거 후에도 재발.\n5. 전신상태: 양성은 성장이 느려 전신 영향 경미 / 악성은 영양물질이 많이 필요해 전신쇠약·체중감소 동반.");
E("pa9","종양의 정의·종류","sarcoma와 carcinoma를 기원 조직과 생기는 조직의 예를 들어 비교하여 서술하시오.",["중간엽","비상피","근육","뼈","혈액","상피","점막","소화기"],"sarcoma(육종): 중간엽조직(mesenchymal tissue) 기원. 비상피성조직(근육, 뼈, 혈액)에 생긴 악성종양. 예: myosarcoma, 골육종, 지방육종.\ncarcinoma(암종): 상피세포(epithelial cell) 기원. 상피조직(표피, 피부, 점막, 소화기계, 비뇨기계 등)에 생긴 악성종양. 예: adenocarcinoma, 편평상피암종, 위암, 간암, 폐암.");
E("pa9","분류·명명","종양을 조직발생학적으로 분류하고, 양성·악성의 상피성/간엽성 종양을 예를 들어 서술하시오.",["상피성","비상피성","oma","샘종","유두종","근종","골종","연골종","암종","육종"],"조직발생학적 분류에 따라 상피성과 비상피성(신경, 결합, 근육조직 = 간엽성)으로 나눈다.\n양성종양은 구성 세포 뒤에 -종(oma)을 붙인다(예외: melanoma, hepatoma).\n- 양성 간엽성: 근종, 골종, 연골종\n- 양성 상피성: 샘종(adenoma), 유두종(papilloma)\n- 악성 상피성 = 암종(carcinoma): 편평상피암종, 샘암종, 위암, 간암, 폐암\n- 악성 간엽성 = 육종(sarcoma): 육종, 골육종, 지방육종");
E("pa9","TNM 병기","TNM 암 병기 분류에서 T, N, M이 각각 무엇을 의미하고 어떻게 구분하는지 서술하시오.",["크기","범위","침범","림프절","원격전이","1~4","0~3"],"T(tumor extent): 종양의 크기나 범위, 주위조직 침범정도. 1~4기 (T2: 2~5cm, T3: T2보다 크나 장기 내 국한, T4: 주변 조직과 유착·침윤).\nN(lymph node status): 림프절 전이 여부. 0~3기.\nM(distant metastasis): 원격전이 여부. 있음/없음(0/1). M1이면 4기.");
/* ---------- 키워드 카드 ---------- */
K("pa9","종양의 정의·종류","종양(Neoplasm)","neos(새롭게) + plasm(만들어진 것) = new + formation. 양성(benign)과 악성(malignant, cancer)으로 나뉨");
K("pa9","종양의 정의·종류","Sarcoma(육종)","중간엽조직(mesenchymal tissue) 기원 = 비상피성조직(근육, 뼈, 혈액)에 생긴 악성종양");
K("pa9","종양의 정의·종류","Carcinoma(암종)","상피세포 기원 = 상피조직(표피, 피부, 점막, 소화기계, 비뇨기계)에 생긴 악성종양 (예: adenocarcinoma)");
K("pa9","양성 vs 악성","양성 vs 악성 5가지 비교","성장속도 · 성장양상(팽창+피막 vs 침윤) · 전이 · 재발 · 전신상태(경미 vs 전신쇠약·체중감소)");
K("pa9","분류·명명","-oma 명명의 예외","melanoma, hepatoma (이름은 -oma지만 악성)");
K("pa9","TNM 병기","TNM 병기","T: 크기·범위·주위조직 침범(1~4기) / N: 림프절 전이(0~3기) / M: 원격전이(0/1)");

/* ---------- 원포인트 레슨 ---------- */
L(9,1,"pa9","종양의 정의·종류","종양의 정의와 양성·악성종양",[
 ["종양(Neoplasm, Tumor)","새롭게(neos) 만들어진 것(plasm) = new + formation. 양성(benign) 또는 악성(malignant; cancer, 암)으로 나뉜다."],
 ["양성종양","전이가 되지 않는 종양(adenoma, papilloma, polyp, -oma). 발생모세포와 유사한 형태 및 구조."],
 ["악성종양","형성 후 다른 조직으로 전이되는 종양."],
 ["Sarcoma","중간엽조직(mesenchymal tissue) 기원. 비상피성조직(근육, 뼈, 혈액)에 생긴 악성종양 (예: myosarcoma)."],
 ["Carcinoma","상피세포(epithelial cell) 기원. 상피조직(표피, 피부, 점막, 소화기계, 비뇨기계 등)에 생긴 악성종양 (예: adenocarcinoma)."]
]);
L(9,2,"pa9","양성 vs 악성","양성종양과 악성종양의 특성",[
 ["1. 성장속도","양성: 느리게 성장, 일정 크기가 되면 멈춤 / 악성: 빨리 성장, 정지 없이 계속."],
 ["2. 성장양상","양성: 팽창되며 커지고 피막이 잘 형성 / 악성: 피막형성 불확실, 침윤성 성장."],
 ["3. 전이","양성: 전이 없음 / 악성: 전이."],
 ["4. 재발","양성: 특이한 경우 제외하고 재발 없음 / 악성: 충분한 수술적 제거 후에도 재발."],
 ["5. 전신상태","양성: 성장이 느려 전신 영향 경미 / 악성: 성장이 빨라 영양물질이 많이 필요 → 전신쇠약, 체중감소."]
]);
L(10,1,"pa9","분류·명명","종양의 분류 및 명명",[
 ["분류 기준","조직발생학적 분류에 따라 상피성과 비상피성(신경, 결합, 근육조직 = 중간엽성·간엽성)으로 분류."],
 ["양성종양 명명","구성 세포 뒤에 -종(oma). 예외: melanoma, hepatoma."],
 ["양성 간엽성종양","근종(myoma), 골종(osteoma), 연골종(chondroma)."],
 ["양성 상피성종양","샘종(선종, adenoma), 유두종(papilloma)."],
 ["악성 상피성종양 = 암종(carcinoma)","편평상피암종(squamous cell carcinoma), 샘암종(adenocarcinoma), 위암, 간암, 폐암."],
 ["악성 간엽성종양 = 육종(sarcoma)","육종, 골육종(osteosarcoma), 지방육종(liposarcoma)."]
]);
L(10,2,"pa9","TNM 병기","TNM 암 병기(Stage) 분류",[
 ["T stage (tumor extent)","종양의 크기나 범위, 주위조직 침범정도. 1~4기. T2: 2~5cm 정도, T3: T2보다 크나 장기 내 국한, T4: 주변 조직과 유착·침윤."],
 ["N stage (lymph node status)","림프절 전이 여부. 0~3기. N0: 림프절 병변의 증거 없음."],
 ["M stage (distant metastasis)","원격전이 여부. 없음(M0)/있음(M1). M1이면 4기."]
]);

/* ======================= Chap 12. 심장혈관계통 ======================= */


/* ---------- 단답형(주관식) ---------- */
S("pa12","선천성 심장질환","팔로 4징후(tetralogy of Fallot)의 4가지 구성요소를 쓰시오.",["폐동맥협착,우심실비대,심실중격결손,대동맥우방전위","폐동맥협착,우심실비대,심실사이막결손,대동맥우방전위"],"①폐동맥협착증 ②우심실비대 ③심실중격결손 ④대동맥 우방전위.","폐동맥협착증, 우심실비대, 심실중격결손, 대동맥 우방전위");
S("pa12","선천성 심장질환","선천성 심장질환 중 빈도가 많은 것으로 표시된 질환은?",["심실중격결손","심실사이막결손","VSD","ventricular septal defect"],"선천성 심장질환: 심방사이막결손(ASD), 심실사이막결손(VSD, 빈도 多), 팔로 4징후.","심실사이막결손(심실중격결손, VSD)");
S("pa12","허혈성 심장질환","가슴조임증(협심증)은 어떤 혈관의 어떤 현상으로 심장근육에 허혈이 생기는가?",["관상동맥,연축","coronary,spasm"],"Coronary artery의 spasm → heart muscle ischemia.","관상동맥(coronary artery)의 연축(spasm)");
S("pa12","허혈성 심장질환","압박감을 동반한 가슴통증이 몇 분 이상 지속되면 heart attack으로 보는가?",["15분","15"],"협심증 증상: 압박감 동반 가슴통증, nausea, 호흡곤란, 왼쪽 어깨·팔 방사통.","15분");
S("pa12","허혈성 심장질환","협심증에서 방사통(referred pain)이 나타나는 부위는?",["왼쪽어깨,팔","왼어깨,팔","좌측어깨,팔","왼쪽,어깨,팔"],"왼쪽 어깨와 팔로 방사통.","왼쪽 어깨와 팔");
S("pa12","심부전","심장이 신체가 필요한 만큼 충분한 혈류를 공급해주지 못하는 상태는?",["심부전","심장기능상실","heart failure","울혈성심부전"],"심장기능상실(심부전, heart failure), 울혈성 심부전(congestive heart failure).","심장기능상실(심부전)");
S("pa12","심부전","강의자료에 제시된 심부전의 대표적인 원인은?",["고혈압","hypertension"],"원인: 고혈압 및 기타.","고혈압");
S("pa12","심부전","심부전에서 좌심실 기능부전으로 심장이 커지면(enlargement) 나타나는 맥박 변화는?",["tachycardia","빈맥"],"좌심실의 기능부전 enlargement → tachycardia.","tachycardia(빈맥)");
S("pa12","심부전","심부전에서 심박출량(output)이 50% 감소하면 발생하는 현상은?",["clotting","응고"],"output 50% 감소 → clotting 현상 발생.","clotting(응고) 현상");
S("pa12","혈관질환","혈관벽의 병리적 소견으로 강조된 혈관질환은?",["죽상동맥경화","죽상경화","atherosclerosis"],"죽상동맥경화증(atherosclerosis): 혈관벽의 병리적소견!!!","죽상동맥경화증(atherosclerosis)");
S("pa12","혈관질환","지주막하출혈(subarachnoid hemorrhage)의 65%를 차지하는 혈관질환은?",["동맥류","aneurysm"],"동맥류(Aneurysm): subarachnoid hemorrhage의 65%.","동맥류(aneurysm)");
S("pa12","혈관질환","버거씨병(Buerger's disease)의 다른 이름은?",["폐색성혈전혈관염","폐쇄성혈전혈관염","thromboangiitis obliterans"],"폐색(쇄)성 혈전혈관염.","폐색(쇄)성 혈전혈관염(thromboangiitis obliterans)");
/* ---------- 서술형 ---------- */
E("pa12","허혈성 심장질환","가슴조임증(협심증, angina pectoris)의 기전과 증상을 서술하시오.",["관상동맥","연축","허혈","가슴통증","15분","호흡곤란","왼쪽","어깨"],"기전: Coronary artery(관상동맥)의 spasm(연축) → heart muscle의 ischemia(허혈).\n증상: 심한 압박감을 동반한 가슴통증(15분 이상 지속 시 heart attack), nausea, 호흡곤란(shortness of breath), 왼쪽 어깨와 팔로 방사통(referred pain).");
E("pa12","심부전","심부전(울혈성 심부전)의 정의, 원인, 증상을 서술하시오.",["혈류","고혈압","tachycardia","clotting","호흡곤란","폐부종","복수","부종"],"정의: 심장이 신체가 필요한 만큼의 충분한 혈류를 공급해주지 못하는 것.\n원인: 고혈압 및 기타. 좌심실 기능부전 enlargement → tachycardia, output 50% 감소 → clotting 현상.\n증상(그림): 기침, 피로, 호흡곤란, 폐부종, 흉막삼출, 복수, 발목·다리 부종.");
E("pa12","선천성 심장질환","선천성 심장질환의 종류를 쓰고, 팔로 4징후의 구성요소를 서술하시오.",["심방","심실","팔로","폐동맥협착","우심실비대","대동맥"],"선천성 심장질환: 심방사이막결손(ASD), 심실사이막결손(VSD, 빈도 多), 팔로 4징후(TF).\n팔로 4징후: ①폐동맥협착증 ②우심실비대 ③심실중격결손 ④대동맥 우방전위.");
E("pa12","혈관질환","강의자료의 혈관질환 6가지를 쓰고 각각의 특징을 아는 대로 서술하시오.",["죽상동맥경화","동맥류","레이노드","버거","하지정맥류","폐색전"],"- 죽상동맥경화증(atherosclerosis): 혈관벽의 병리적 소견\n- 동맥류(aneurysm): subarachnoid hemorrhage의 65%\n- 레이노드병(Raynaud's disease)\n- 버거씨병(Buerger's disease): 폐색(쇄)성 혈전혈관염(thromboangiitis obliterans)\n- 하지정맥류(varicose vein)\n- 폐색전증(pulmonary embolism)");
/* ---------- 키워드 카드 ---------- */
K("pa12","선천성 심장질환","팔로 4징후 (TF)","①폐동맥협착증 ②우심실비대 ③심실중격결손 ④대동맥 우방전위");
K("pa12","선천성 심장질환","선천성 심장질환 종류","심방사이막결손(ASD), 심실사이막결손(VSD, 빈도 多), 팔로 4징후");
K("pa12","허혈성 심장질환","가슴조임증(협심증, angina pectoris)","관상동맥 연축 → 심근 허혈. 압박감 동반 가슴통증(15분↑이면 heart attack), 오심, 호흡곤란, 왼쪽 어깨·팔 방사통");
K("pa12","심부전","심부전 (heart failure)","필요한 만큼 혈류 공급 못함. 원인: 고혈압 등. 좌심실 기능부전 enlargement → tachycardia, output 50%↓ → clotting");
K("pa12","심부전","울혈성 심부전 증상","기침, 피로, 호흡곤란, 폐부종, 흉막삼출, 복수, 발목·다리 부종");
K("pa12","혈관질환","버거씨병 (Buerger's disease)","폐색(쇄)성 혈전혈관염 = thromboangiitis obliterans");
K("pa12","혈관질환","동맥류 (Aneurysm)","subarachnoid hemorrhage의 65%");
K("pa12","혈관질환","혈관질환 목록","죽상동맥경화증(혈관벽의 병리적 소견), 동맥류, 레이노드병, 버거씨병, 하지정맥류, 폐색전증");

/* ---------- 원포인트 레슨 ---------- */
L(11,1,"pa12","선천성·허혈성 심장질환","선천성 심장질환과 허혈성 심장질환",[
 ["선천성 심장질환","심방사이막결손(ASD), 심실사이막결손(VSD, 빈도 多), 팔로 4징후."],
 ["팔로 4징후(TF)","①폐동맥협착증 ②우심실비대 ③심실중격결손 ④대동맥 우방전위."],
 ["가슴조임증(협심증)","Coronary artery의 spasm → heart muscle의 ischemia."],
 ["협심증 증상","심한 압박감을 동반한 가슴통증(15분 이상 지속 시 heart attack), nausea, 호흡곤란, 왼쪽 어깨와 팔로 방사통(referred pain)."]
]);
L(11,2,"pa12","심부전·혈관질환","심부전과 혈관질환",[
 ["심부전 / 울혈성 심부전","심장이 신체가 필요한 만큼의 충분한 혈류를 공급해주지 못하는 것."],
 ["원인","고혈압 및 기타. 좌심실 기능부전 enlargement → tachycardia. output 50% 감소 → clotting 현상 발생."],
 ["증상(그림)","기침, 피로, 호흡곤란, 폐부종, 흉막삼출, 복수, 발목·다리 부종."],
 ["혈관질환","죽상동맥경화증(혈관벽의 병리적 소견!!!), 동맥류(subarachnoid hemorrhage의 65%), 레이노드병, 버거씨병(폐색성 혈전혈관염), 하지정맥류, 폐색전증."]
]);

/* ======================= Chap 17. 신경계 질환 ======================= */


/* ---------- 단답형(주관식) ---------- */
S("pa17","뇌졸중","뇌졸중에서 출혈(hemorrhage)과 허혈(ischemia)의 비율(%)을 쓰시오.",["15,85"],"Hemorrhage 15%, Ischemia 85%.","출혈 15% : 허혈 85%");
S("pa17","뇌졸중","뇌내출혈(intracerebral hemorrhage)의 세부 분류 2가지를 쓰시오.",["ganglionic,lobar"],"출혈: epidural, subdural, subarachnoid, intracerebral(ganglionic, lobar).","Ganglionic hemorrhage, Lobar hemorrhage");
S("pa17","뇌졸중","허혈성 뇌졸중(ischemia)의 종류 3가지를 쓰시오.",["thrombotic,embolic,lacunar","혈전,색전,열공"],"Ischemia 85%.","Thrombotic stroke, Embolic stroke, Lacunar stroke");
S("pa17","탈수초성 질환","탈수초성 질환에서 손상되는 신경아교세포는?",["oligodendroglia","희소돌기아교","핍지교"],"oligodendroglia의 손상이나 수초(myelin) 자체의 파괴.","oligodendroglia(희소돌기아교세포)");
S("pa17","탈수초성 질환","강의자료에 제시된 탈수초성 질환의 원인 3가지를 쓰시오.",["infection,trauma,pregnancy","감염,외상,임신"],"→ oligodendroglia 손상이나 myelin 자체의 파괴.","infection(감염), trauma(외상), pregnancy(임신)");
S("pa17","탈수초성 질환","다발성 경화증의 샤르코 3징후를 쓰시오.",["눈떨림,의도진전,언어장애","nystagmus,intention,scanning","안구진탕,의도진전,언어장애"],"nystagmus, intention tremor, scanning speech.","눈떨림(nystagmus), 의도진전(intention tremor), 언어장애(scanning speech)");
S("pa17","탈수초성 질환","다발성 경화증과 관련해 강의자료에 제시된 sign과 phenomenon의 이름을 쓰시오.",["lhermitte,uhthoff"],"MS: 샤르코 3징후, Lhermitte sign, Uhthoff's phenomenon.","Lhermitte sign, Uhthoff's phenomenon");
S("pa17","탈수초성 질환","다발성 경화증은 중추신경계(CNS)와 말초신경계(PNS) 중 어디의 질환인가?",["CNS","중추"],"길랭-바레 증후군은 PNS.","CNS(중추신경계)");
S("pa17","탈수초성 질환","길랭-바레 증후군(Guillain-Barré syndrome)의 다른 이름(약어)은?",["AIDP","acute inflammatory demyelinating polyneuropathy"],"PNS 질환. 대칭성 상행성 운동마비.","AIDP (Acute inflammatory demyelinating polyneuropathy)");
S("pa17","탈수초성 질환","길랭-바레 증후군의 운동마비 양상은?",["대칭,상행"],"PNS의 탈수초성 질환.","대칭성 상행성 운동마비");
S("pa17","탈수초성 질환","Miller-Fisher syndrome의 3징후(triad)를 쓰시오.",["ophthalmoplegia,ataxia,areflexia","안근마비,운동실조,반사소실"],"길랭-바레 증후군의 변형.","ophthalmoplegia(안근마비), ataxia(운동실조), areflexia(반사소실)");
S("pa17","퇴행성 질환","알츠하이머병의 노인판(senile plaque)에 침착되는 물질은?",["아밀로이드","amyloid"],"노인판: Amyloid plaques 침착. 신경원섬유매듭(tangle): 타우단백질.","아밀로이드(amyloid)");
S("pa17","퇴행성 질환","알츠하이머병의 신경원섬유매듭(tangle)을 형성하는 단백질은?",["타우","tau","타우단백"],"노인판은 아밀로이드.","타우단백질");
S("pa17","퇴행성 질환","파킨슨증(Parkinsonism)의 병변 부위와 관련 신경전달물질을 쓰시오.",["흑질,도파민","substantia nigra,dopamine"],"헌팅턴은 선조체(striatum) - GABA.","흑질(substantia nigra) - 도파민(dopamine)");
S("pa17","퇴행성 질환","파킨슨증의 주요 증상 3가지를 쓰시오.",["서동,강직,떨림","운동완서,강직,떨림","bradykinesia,rigidity,tremor","akinesia,rigidity,tremor","운동불능,강직,떨림"],"bradykinesia(akinesia), (cogwheel) rigidity, resting tremor.","서동(bradykinesia, akinesia), 톱니바퀴 강직(cogwheel rigidity), 안정 시 떨림(resting tremor)");
S("pa17","퇴행성 질환","헌팅턴 무도병의 병변 부위와 관련 신경전달물질을 쓰시오.",["선조체,GABA","striatum,gaba","선조체,가바"],"파킨슨은 흑질 - 도파민.","선조체(striatum) - GABA");
S("pa17","ALS","ALS(근위축성 측삭경화증)에서 선택적으로 파괴되는 세포는?",["상위,하위","upper,lower","UMN,LMN"],"운동신경세포의 선택적 파괴(Upper MN + Lower MN).","상위 운동신경세포 + 하위 운동신경세포 (Upper MN + Lower MN)");
S("pa17","ALS","ALS에서 원인 불명(unknown cause)의 비율은?",["90~95%","90~95"],"유전성 5~10%. 가설: 글루타민산 과잉설, 신경영양인자 결핍설 등.","90~95%");
S("pa17","ALS","ALS의 평균 예후(생존 기간)는?",["3~4년","3~4"],"평균 3~4년, 5~10년 이내 사망.","평균 3~4년 (5~10년 이내 사망)");
S("pa17","ALS","ALS 진단에 사용하는 검사 2가지를 쓰시오.",["근전도,신경전도","EMG,NCS","EMG,NCV"],"+ 임상적 증상.","근전도 & 신경전도 검사");
/* ---------- 서술형 ---------- */
E("pa17","뇌졸중","뇌졸중을 출혈성과 허혈성으로 나누어 비율과 종류를 서술하시오.",["15","85","epidural","subdural","subarachnoid","intracerebral","thrombotic","embolic","lacunar"],"Hemorrhage(15%): Epidural, Subdural, Subarachnoid, Intracerebral hemorrhage(Ganglionic, Lobar).\nIschemia(85%): Thrombotic stroke, Embolic stroke, Lacunar stroke.");
E("pa17","탈수초성 질환","다발성 경화증(MS)과 길랭-바레 증후군(GBS)을 비교하여 서술하시오.",["CNS","PNS","눈떨림","의도진전","언어장애","Lhermitte","Uhthoff","AIDP","상행"],"공통: 탈수초성 질환(infection, trauma, pregnancy 등 → oligodendroglia 손상 또는 myelin 파괴).\nMS(CNS): 샤르코 3징후(눈떨림, 의도진전, scanning speech), Lhermitte sign, Uhthoff's phenomenon. 초기 호소는 감각·뇌신경 장애 > 운동장애·소뇌이상.\nGBS(PNS): = AIDP. 대칭성 상행성 운동마비. 변형인 Miller-Fisher syndrome은 ophthalmoplegia, ataxia, areflexia.");
E("pa17","퇴행성 질환","알츠하이머병, 파킨슨증, 헌팅턴 무도병의 침범 부위와 특징을 비교하여 서술하시오.",["대뇌피질","아밀로이드","타우","기저핵","흑질","도파민","선조체","GABA","무도"],"알츠하이머병(대뇌피질 침범, 치매): 노인판(아밀로이드판 침착), 신경원섬유매듭(타우단백질).\n파킨슨증(기저핵): substantia nigra - dopamine. 서동(akinesia), cogwheel rigidity, resting tremor.\n헌팅턴 무도병(기저핵): striatum - GABA. 무도성 운동, 치매, 유전, 전신성 경련, 운동과잉.");
E("pa17","ALS","ALS의 정의, 원인, 증상, 예후와 물리치료 목표를 서술하시오.",["상위","하위","90","유전","남","연하","호흡","3~4년","구축","일상생활"],"정의: 운동신경세포의 선택적 파괴(Upper MN + Lower MN).\n원인: unknown cause 90~95%(글루타민산 과잉설, 신경영양인자 결핍설 등), 유전성 5~10%, 남>여.\n증상: 경미한 운동장애로 시작, 근육약화 + 연축, 구음장애·연하장애 → 호흡장애로 수년 내 사망.\n진단: 근전도·신경전도 검사, 임상 증상. 예후: 평균 3~4년, 5~10년 이내 사망. 치료: 글루타민산 억제 약물 등.\n물리치료: 관절구축 예방, 독립적 일상생활 동작 수행, 호흡물리치료를 통한 생명 연장과 삶의 질 강화.");
/* ---------- 키워드 카드 ---------- */
K("pa17","뇌졸중","뇌졸중 분류","Hemorrhage 15%(epidural, subdural, subarachnoid, intracerebral[ganglionic, lobar]) / Ischemia 85%(thrombotic, embolic, lacunar)");
K("pa17","탈수초성 질환","탈수초성 질환","infection, trauma, pregnancy 등 → oligodendroglia 손상 또는 myelin 자체 파괴");
K("pa17","탈수초성 질환","샤르코 3징후 (MS)","눈떨림(nystagmus), 의도진전(intention tremor), 언어장애(scanning speech)");
K("pa17","탈수초성 질환","다발성 경화증 (MS)","CNS. 샤르코 3징후, Lhermitte sign, Uhthoff's phenomenon. 초기: 감각·뇌신경 장애 > 운동·소뇌이상");
K("pa17","탈수초성 질환","Guillain-Barré syndrome","PNS. = AIDP. 대칭성 상행성 운동마비");
K("pa17","탈수초성 질환","Miller-Fisher syndrome","Triad: ophthalmoplegia(안근마비), ataxia(운동실조), areflexia(반사소실)");
K("pa17","퇴행성 질환","Alzheimer disease","대뇌피질 침범 치매. 노인판(아밀로이드판 침착) + 신경원섬유매듭(타우단백질)");
K("pa17","퇴행성 질환","Parkinsonism","흑질(substantia nigra) - 도파민. 서동(akinesia), 톱니바퀴 강직, 안정 시 떨림");
K("pa17","퇴행성 질환","Huntington's chorea","선조체(striatum) - GABA. 무도성 운동, 치매, 유전, 전신성 경련, 운동과잉");
K("pa17","ALS","ALS (근위축성 측삭경화증)","UMN+LMN 선택적 파괴. 원인불명 90~95%, 유전 5~10%, 남>여. 근약화+연축, 구음·연하장애 → 호흡장애로 사망. 평균 3~4년");
K("pa17","ALS","ALS 물리치료","관절구축 예방, 독립적 ADL 수행, 호흡물리치료로 생명 연장과 삶의 질 강화");

/* ---------- 원포인트 레슨 ---------- */
L(12,1,"pa17","뇌졸중","뇌졸중: 출혈과 허혈",[
 ["Hemorrhage (15%)","Epidural, Subdural, Subarachnoid, Intracerebral hemorrhage. Intracerebral은 Ganglionic / Lobar hemorrhage로 나뉜다."],
 ["Ischemia (85%)","Thrombotic stroke, Embolic stroke, Lacunar stroke."]
]);
L(12,2,"pa17","탈수초성 질환","탈수초성 질환: MS와 길랭-바레",[
 ["원인·병리","infection, trauma, pregnancy 등 → oligodendroglia의 손상이나 수초(myelin) 자체의 파괴."],
 ["다발성 경화증 (CNS)","샤르코 3징후: 눈떨림(nystagmus), 의도진전(intention tremor), 언어장애(scanning speech). Lhermitte sign, Uhthoff's phenomenon. 초기 호소: 감각·뇌신경 장애 > 운동장애·소뇌이상."],
 ["Guillain-Barré syndrome (PNS)","= AIDP. 대칭성 상행성 운동마비."],
 ["Miller-Fisher syndrome","Triad: ophthalmoplegia, ataxia, areflexia."]
]);
L(13,1,"pa17","퇴행성 질환","퇴행성 질환: 치매와 기저핵 질환",[
 ["대뇌피질 침범: Alzheimer disease","노인판(senile plaque): 아밀로이드판 침착. 신경원섬유매듭(tangle) 형성(타우단백질)."],
 ["기저핵 침범: Parkinsonism","Substantia nigra - Dopamine. bradykinesia(akinesia), (cogwheel) rigidity, resting tremor."],
 ["기저핵 침범: Huntington's chorea","Striatum - GABA. 무도성 운동, 치매 증상, 유전, 전신성 경련, 운동과잉."]
]);
L(13,2,"pa17","ALS","근위축성 측삭경화증 (ALS)",[
 ["정의","운동신경세포의 선택적 파괴 (Upper MN + Lower MN)."],
 ["원인","unknown cause(90~95%): 글루타민산 과잉설, 신경영양인자 결핍설 등. 유전성(5~10%). 남>여."],
 ["증상","경미한 운동장애로 시작, 근육약화 + 근육 부분수축(연축), 구음장애·연하장애 → 호흡장애로 수년 내 사망."],
 ["진단·예후·치료","진단: 근전도·신경전도 검사, 임상 증상. 예후: 평균 3~4년, 5~10년 이내 사망. 치료: 글루타민산 억제 약물 등."],
 ["물리치료","관절구축 예방, 독립적 일상생활 동작 수행, 호흡물리치료를 통한 생명 연장과 삶의 질 강화."]
]);
})();
