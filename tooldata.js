/* casenote TOOL 해석 근거 데이터
   필드: c 코드, ko 뜻(짧게 정리), en 영어, unit 단위, when 조건, p 발췌 PDF 쪽
   근거: ICAO Doc 10066 PANS-AIM 발췌본(첨부 PDF). 뜻은 원문 문장을 옮기지 않고 짧게 정리했습니다.
   ext:true 는 이 발췌본에 뜻이 없어 다른 근거로 보완한 항목입니다. */
const TD={
 doc:'ICAO Doc 10066 PANS-AIM 발췌본',
 ver:'발행일·개정번호 표기 없음',
 warn:'참고용입니다. 최신 AIP/NOTAM/회사 자료가 우선합니다. 국내 「항공정보업무 기준」 2026-09-03판은 대조하지 않았습니다.',
 purpose:{
  N:{en:'Immediate attention of flight crew members',ko:'운항승무원의 즉각적인 주의가 필요',p:4},
  B:{en:'Operational significance, selected for PIB entry',ko:'비행 전 브리핑 대상 (PIB(비행전 정보게시)에 수록하는 운항상 중요 NOTAM)',p:4},
  O:{en:'Concerning flight operations',ko:'운항에 관한 사항',p:4},
  M:{en:'Miscellaneous; not for briefing, available on request',ko:'기타 (브리핑 대상 아님, 요청 시 제공)',p:4},
  K:{en:'NOTAM is a checklist',ko:'체크리스트 NOTAM',p:4}},
 qx:{TT:{en:'Operationally significant information / AIRAC AIP AMDT or SUP',ko:'AIRAC AIP 수정판·보충판 발행 알림 또는 운항상 중요 정보',p:3},
     KKKK:{en:'Checklist of valid NOTAM',ko:'유효 NOTAM 대조표(체크리스트)',p:3}},
 type:{NOTAMN:{ko:'신규 NOTAM',p:6,ext:true},NOTAMR:{ko:'대체 NOTAM',p:6,ext:true},NOTAMC:{ko:'취소 NOTAM',p:3}},
 item:{
  A:{ko:'대상 비행장·FIR (ICAO 지명약어)',p:5},
  B:{ko:'효력 시작',unit:'UTC, YYMMDDhhmm',when:'NOTAMR·C는 발행 시각',p:6},
  C:{ko:'효력 종료',unit:'UTC, YYMMDDhhmm',when:'PERM 영구 · EST 추정(그 시각 전에 취소·대체)',p:6},
  D:{ko:'적용 일정',when:'B)~C) 사이의 특정 시간대',p:6},
  E:{ko:'내용',p:7},
  F:{ko:'하한 고도',when:'GND 지면 · SFC 표면',p:7},
  G:{ko:'상한 고도',when:'UNL 무제한',p:7}},
 snow:{
  p:{cc:17,cov:18,dep:18,cond:18,width:19,situ:19,valid:15},
  validH:8,
  note:{cov:'NR: 보고 없음',dep:'깊이는 고인 물·슬러시·젖은 눈·마른 눈일 때만 보고합니다'},
  easa:['SLIPPERY WET','SPECIALLY PREPARED WINTER RUNWAY']},
 ash:{
  p:{gen:22,head:23,color:24,item:23},
  validH:24,
  item:{
   A:{ko:'영향 FIR',p:23},
   B:{ko:'첫 분화 일시',unit:'UTC',p:24},
   C:{ko:'화산 이름·번호',p:24},
   D:{ko:'화산 위치',unit:'위·경도(도) 또는 NAVAID 기준 방위·거리',p:24},
   E:{ko:'경보 색상(화산 활동 단계)',p:24},
   F:{ko:'화산재 구름의 범위와 저·고 고도',unit:'원문 단위 확인',p:25},
   G:{ko:'화산재 구름의 예상 이동 방향',p:25},
   H:{ko:'영향받는 항로·비행고도',p:25},
   I:{ko:'폐쇄 공역·항로와 대체 항로',p:25},
   J:{ko:'정보 출처',p:25},
   K:{ko:'기타 운항상 중요 정보',p:25}},
  color:{
   GREEN:{ko:'녹색: 정상, 비분화 상태 (상위 단계에서 내려온 경우 활동이 멎고 정상 복귀)',p:24},
   YELLOW:{ko:'황색: 평소보다 높은 이상 징후 (하향된 경우 크게 줄었으나 재증가를 감시)',p:24},
   ORANGE:{ko:'주황: 분화 가능성 증가, 또는 화산재가 없거나 적은 분화 진행',p:24},
   RED:{ko:'적색: 다량의 화산재를 내는 분화가 임박했거나 진행 중',p:24}}}
};
